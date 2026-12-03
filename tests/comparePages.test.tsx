import { readFileSync } from "node:fs";
import { MemoryRouter } from "react-router-dom";
import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import handler from "../api/markdown";
import { routes } from "../src/App";
import { COMPARE_PAGES } from "../src/content/comparePages";
import { ORGANIZATION_ID, faqPageJsonLd } from "../src/content/faqPageJsonLd";
import { TOPIC_PAGES } from "../src/content/topicPages";
import { TopicPageView } from "../src/pages/TopicPage";

vi.mock("vite-react-ssg", () => ({
  Head: ({ children }: { children?: unknown }) => children ?? null,
}));
vi.mock("posthog-js", () => ({ default: { capture: vi.fn(), init: vi.fn() } }));

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const render = (page: (typeof COMPARE_PAGES)[number]) =>
  renderToString(<MemoryRouter><TopicPageView page={page} /></MemoryRouter>).replaceAll("&#x27;", "'").replaceAll("&amp;", "&");

describe("comparison pages", () => {
  for (const page of COMPARE_PAGES) {
    it(`publishes ${page.path} with real tables, the shared CTA and matching FAQ schema`, async () => {
      expect(routes.some((route) => route.path === page.path)).toBe(true);
      expect(read("public/llms.txt")).toContain(`https://buildwithporter.com${page.path}`);
      const html = render(page);
      expect(html).toContain(`>${page.h1}<`);
      expect(html).toContain(page.lede);
      expect(html).toContain(">Talk to Porter<");
      expect(html).not.toContain("/contact");
      expect(html).not.toContain("—");
      expect(html).not.toContain("Editor's notes");
      expect(html).not.toContain("Target queries");
      for (const link of page.related) expect(html).toContain(`href="${link.href}"`);
      const nodes = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1] ?? ""));
      expect(nodes).toContainEqual(faqPageJsonLd(page.faqs, ORGANIZATION_ID));
      if (page.article) {
        expect(html).toContain(`By ${page.byline}`);
        expect(nodes.find((node) => node["@type"] === "Article")).toMatchObject({ headline: page.h1, author: { name: "Michael Fajardo" } });
      }
      const response = handler(new Request(`https://buildwithporter.com${page.path}`, { headers: { accept: "text/markdown" } }));
      expect((await response.text()).startsWith(`# ${page.h1}`)).toBe(true);
    });
  }

  it("renders the multi-entity comparison as an HTML table", () => {
    const html = render(COMPARE_PAGES[1]!);
    expect(html).toContain("<table");
    expect(html).toContain('<th scope="col">AccountingDepartment.com</th>');
  });

  it("is linked from the pages the handoff names", () => {
    const multi = TOPIC_PAGES.find((page) => page.path === "/multi-entity")!;
    const faq = TOPIC_PAGES.find((page) => page.path === "/faq")!;
    expect(multi.related.some((link) => link.href === "/compare/multi-entity-accounting")).toBe(true);
    expect(faq.related.some((link) => link.href === "/compare/quickbooks-live-alternative")).toBe(true);
    expect(read("src/pages/BooksCleanup.tsx")).toContain("/compare/quickbooks-live-alternative");
    expect(read("src/blog/posts/2026-06-24-how-to-switch-bookkeepers.md")).toContain("(/compare/quickbooks-live-alternative)");
    expect(read("src/blog/posts/2026-06-26-what-does-ai-bookkeeping-actually-mean.md")).toContain("(/guides/ai-bookkeeping-firms)");
  });
});
