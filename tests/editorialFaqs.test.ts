// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getPostBySlug } from "../src/blog/posts";
import { TOPIC_INDEXES } from "../src/content/topicIndexes";
import { TOPIC_PAGES } from "../src/content/topicPages";

// Reason: visitors see editorial/pages/*.html while the FAQPage JSON-LD comes from src/content
// and post frontmatter. Search engines require the two to match exactly.
function visibleFaqs(path: string) {
  const document = new DOMParser().parseFromString(readFileSync(`editorial/pages${path}.html`, "utf8"), "text/html");
  return [...document.querySelectorAll("details.faq__item, details.inlineFAQ")].map((item) => ({
    q: (item.querySelector(".faq__q-text") ?? item.querySelector("summary"))?.textContent,
    a: (item.querySelector(".faq__a") ?? item.querySelector("p"))?.textContent,
  }));
}

const topicFaqs = (path: string) => [...TOPIC_PAGES, ...TOPIC_INDEXES].find((page) => page.path === path)?.faqs;
const blogFaqs = (path: string) => getPostBySlug(path.replace("/blog/", ""))?.faqs;

describe("visible FAQs match the FAQPage content", () => {
  it.each([
    "/ai-bookkeeping",
    "/compare",
    "/compare/multi-entity-accounting",
    "/guides/ai-bookkeeping-firms",
    "/guides/how-to-choose-an-outsourced-bookkeeping-firm",
    "/blog/consolidate-multiple-companies-quickbooks-online",
    "/blog/how-to-catch-up-on-bookkeeping",
  ])("%s", (path) => {
    const expected = (path.startsWith("/blog/") ? blogFaqs(path) : topicFaqs(path))?.map(({ q, a }) => ({ q, a }));
    expect(expected?.length).toBeGreaterThan(0);
    expect(visibleFaqs(path)).toEqual(expected);
  });
});
