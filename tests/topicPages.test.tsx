import { readFileSync } from "node:fs";
import { MemoryRouter } from "react-router-dom";
import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import handler from "../api/markdown";
import { routes } from "../src/App";
import { ORGANIZATION_ID, faqPageJsonLd } from "../src/content/faqPageJsonLd";
import { TOPIC_PAGES } from "../src/content/topicPages";
import { TopicPageView } from "../src/pages/TopicPage";

vi.mock("vite-react-ssg", () => ({
  Head: ({ children }: { children?: unknown }) => children ?? null,
}));
vi.mock("posthog-js", () => ({ default: { capture: vi.fn(), init: vi.fn() } }));

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

function visible(html: string) {
  return html.replaceAll("&#x27;", "'").replaceAll("&amp;", "&").replaceAll("&quot;", '"');
}

function renderPage(path: string) {
  const page = TOPIC_PAGES.find((item) => item.path === path);
  if (!page) throw new Error(path);
  return visible(renderToString(<MemoryRouter><TopicPageView page={page} /></MemoryRouter>));
}

describe("topic pages", () => {
  const sitemap = read("public/sitemap.xml");
  const llms = read("public/llms.txt");

  for (const page of TOPIC_PAGES) {
    it(`publishes ${page.path} with matching FAQ schema`, () => {
      expect(routes.some((route) => route.path === page.path)).toBe(true);
      expect(sitemap).toContain(`<loc>https://buildwithporter.com${page.path}</loc>`);
      expect(llms).toContain(`https://buildwithporter.com${page.path}`);
      const html = renderPage(page.path);
      expect(html).toContain(`>${page.h1}<`);
      expect(html).toContain(page.title);
      expect(html).toContain(page.description);
      expect(html).toContain(page.lede);
      expect(html).toContain(">Book a call<");
      expect(html).toContain('role="img"');
      expect(html).toContain("Illustrative example");
      expect(html).not.toContain("[VERIFY]");
      expect(html).not.toContain("—");
      // Reason: comparison pages name competitors by design, and cite their revenue bands (not prices).
      if (!page.path.startsWith("/compare/")) {
        // Reason: two guides link to the Bench comparison by name.
        expect(html.replaceAll("Bench alternatives", "")).not.toContain("Bench");
        expect(html).not.toContain("Pilot");
        // Reason: the restaurant page keeps its illustrative delivery payout ($1,000 less $180).
        if (page.path !== "/restaurants") expect(html).not.toMatch(/\$\d/);
      }
      for (const faq of page.faqs) {
        expect(html).toContain(faq.q);
        expect(html).toContain(faq.a);
        if (faq.more) expect(html).toContain(`href="${faq.more.href}"`);
      }
      for (const link of page.related) expect(html).toContain(`href="${link.href}"`);
      const scripts = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((match) => JSON.parse(match[1]));
      const faqPage = scripts.filter((node) => node["@type"] === "FAQPage");
      expect(faqPage).toEqual([faqPageJsonLd(page.faqs, ORGANIZATION_ID)]);
      if (page.article) {
        expect(scripts.find((node) => node["@type"] === "Article")).toMatchObject({ headline: page.h1, datePublished: page.article.datePublished });
      }
    });
  }

  it("omits unverified claims and the competitor price graphic", () => {
    const faq = renderPage("/faq");
    const search = renderPage("/search-funds");
    const family = renderPage("/family-offices");
    const restaurants = renderPage("/restaurants");
    const multi = renderPage("/multi-entity");
    expect(faq).not.toContain("Does Porter prepare tax returns?");
    expect(faq).not.toContain("Is Porter a fractional CFO?");
    expect(search).toContain("Is Porter a fractional CFO?");
    expect(search).not.toContain("Does Porter prepare lender and covenant reporting?");
    expect(search).not.toContain("lender packages");
    expect(family).not.toContain("What Porter does not do");
    expect(family).not.toContain("Does Porter replace our outside CPA?");
    expect(family).not.toContain("Can Porter consolidate companies in different industries?");
    expect(restaurants).not.toContain("Point of sale");
    expect(restaurants).not.toContain("Toast");
    expect(multi).not.toContain("It can also split shared bills across companies.");
    expect(multi).not.toContain("your finance stack");
    expect(multi).not.toContain("Get a tailored recommendation");
    expect(multi).toContain("Split shared bills");
    expect(multi).toContain('href="https://buildwithporter.com/faq"');
  });

  it("serves HTML, never 406, when text/markdown is listed but not preferred", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response("<html></html>", { status: 200, headers: { "content-type": "text/html" } }),
    );
    for (const accept of ["text/markdown, text/html;q=0.9, */*;q=0.8", "text/html;q=0.9, text/markdown;q=0.5"]) {
      const response = await handler(new Request("https://buildwithporter.com/faq", { headers: { accept } }));
      expect(response.status).toBe(200);
      expect(response.headers.get("content-type")).toContain("text/html");
      expect(response.headers.get("vary")).toContain("Accept");
    }
    const [url, init] = fetchMock.mock.calls[0] ?? [];
    expect(String(url)).toBe("https://buildwithporter.com/faq");
    expect(new Headers(init?.headers).get("accept")).toBe("text/html");
    fetchMock.mockRestore();
  });

  it("serves the pages as markdown without verification notes", async () => {
    for (const page of TOPIC_PAGES) {
      const response = handler(new Request(`https://buildwithporter.com${page.path}`, {
        headers: { accept: "text/markdown" },
      }));
      expect(response.status).toBe(200);
      const body = await response.text();
      expect(body.startsWith(`# ${page.h1}`)).toBe(true);
      expect(body).toContain(page.faqs[0]?.q ?? "");
      expect(body).not.toContain("[VERIFY]");
      expect(body).not.toContain("—");
    }
  });
});
