import { readFileSync } from "node:fs";
import { MemoryRouter } from "react-router-dom";
import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { getPostBySlug } from "../src/blog/posts";
import { TOPIC_PAGES } from "../src/content/topicPages";
import { TOPIC_INDEXES } from "../src/content/topicIndexes";
import { TopicIndexPage } from "../src/pages/TopicIndex";

vi.mock("vite-react-ssg", () => ({
  Head: ({ children }: { children?: unknown }) => children ?? null,
}));
vi.mock("posthog-js", () => ({ default: { capture: vi.fn(), init: vi.fn() } }));

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

// Content batch 2 (Michael's DM of 2026-12-13): title tags and meta descriptions from the SEO spec's publishing queue, updated by the wave 2 spec (2026-12-29).
const GUIDES = [
  ["/guides/how-to-choose-an-outsourced-bookkeeping-firm", "Best Outsourced Bookkeeping for Small Business: How to Choose | Porter", 6],
  ["/guides/outsourced-bookkeeping-vs-in-house-vs-software", "Outsourced vs In-House Bookkeeping vs Software", 5],
  ["/guides/outsourced-accounting-for-multi-entity-companies", "Outsourced Accounting for Multi-Entity Companies", 5],
] as const;
const POSTS = [
  ["consolidate-multiple-companies-quickbooks-online", "How to Consolidate Multiple Companies in QuickBooks Online | Porter"],
  ["switching-from-quickbooks-live-bookkeeping", "Switching From QuickBooks Live: A Handoff Checklist"],
  ["multi-location-restaurant-bookkeeping", "Multi-Location Restaurant Bookkeeping: A Guide"],
  ["family-office-accounting-for-operating-companies", "Family Office Accounting for Operating Companies"],
] as const;

describe("content batch 2", () => {
  it.each(GUIDES)("publishes guide %s with its approved title, byline and FAQs", (path, title, faqCount) => {
    const page = TOPIC_PAGES.find((item) => item.path === path);
    expect(page?.title).toBe(title);
    expect(page?.article?.author).toBe("Michael Fajardo");
    expect(page?.article?.byline).toBe("By Michael Fajardo, The CFO Playbook");
    expect(page?.faqs).toHaveLength(faqCount);
    expect(page?.description.length).toBeLessThanOrEqual(160);
  });

  it.each(POSTS)("publishes post %s with its queue title, byline and five FAQs", (slug, seoTitle) => {
    const post = getPostBySlug(slug);
    expect(post?.seoTitle).toBe(seoTitle);
    expect(post?.author).toBe("Michael Fajardo");
    expect(post?.cta).toBe("talk-to-porter");
    expect(post?.faqs).toHaveLength(5);
    expect(post?.description.length).toBeLessThanOrEqual(160);
    expect(post?.rawBody).not.toContain("http:///");
  });

  it("keeps earlier posts on the existing closing box", () => {
    expect(getPostBySlug("when-does-a-small-business-need-a-cfo")?.cta).toBeUndefined();
  });

  it("lists every new URL in the sitemap and llms.txt", () => {
    const sitemap = read("public/sitemap.xml");
    const llms = read("public/llms.txt");
    const urls = [...GUIDES.map(([path]) => path), ...POSTS.map(([slug]) => `/blog/${slug}`), "/guides", "/compare"];
    for (const path of urls) {
      expect(sitemap).toContain(`<loc>https://buildwithporter.com${path}</loc>`);
      expect(llms).toContain(`https://buildwithporter.com${path})`);
    }
  });

  it.each(TOPIC_INDEXES.map((index) => [index.path, index] as const))("renders the %s index with every child page", (path, index) => {
    const html = renderToString(<MemoryRouter><TopicIndexPage index={index} /></MemoryRouter>);
    const children = TOPIC_PAGES.filter((page) => page.path.startsWith(`${path}/`));
    expect(children.length).toBeGreaterThan(1);
    for (const page of children) expect(html).toContain(`href="${page.path}"`);
  });
});
