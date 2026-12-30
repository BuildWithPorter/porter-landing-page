import { readFileSync } from "node:fs";
import type { ReactNode } from "react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import markdownHandler from "../api/markdown";
import { getPostBySlug } from "../src/blog/posts";
import { BlogPost } from "../src/pages/BlogPost";

vi.mock("vite-react-ssg", () => ({
  Head: ({ children }: { children?: ReactNode }) => <div data-seo="">{children}</div>,
}));
vi.mock("posthog-js", () => ({ default: { capture: vi.fn() } }));

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

function pngSize(path: string) {
  const buf = readFileSync(new URL(`../${path}`, import.meta.url));
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

const SLUGS = [
  "how-to-switch-bookkeepers",
  "what-does-ai-bookkeeping-actually-mean",
  "how-to-plan-inventory-when-your-books-cant-see-your-operations",
  "how-much-cash-should-your-business-hold",
  "get-paid-on-time",
  "consolidated-financials-multiple-llcs",
  "how-to-catch-up-on-bookkeeping",
  "finance-checklist-after-acquiring-a-business",
  "month-end-close-checklist-small-business",
  "when-does-a-small-business-need-a-cfo",
];

describe("blog publishing", () => {
  const sitemap = read("public/sitemap.xml");
  const llmsFull = read("public/llms-full.txt");
  const indexNow = read("scripts/indexnow-submit.mjs");

  for (const slug of SLUGS) {
    const url = `https://buildwithporter.com/blog/${slug}`;

    it(`lists /blog/${slug} in the sitemap, llms-full.txt, and the IndexNow source`, () => {
      expect(sitemap).toContain(`<loc>${url}</loc>`);
      expect(llmsFull).toContain(`Source: ${url}`);
      expect(indexNow).toContain("public/sitemap.xml");
    });

    it(`serves a markdown alternate for /blog/${slug}`, async () => {
      const response = markdownHandler(new Request(url, { headers: { Accept: "text/markdown" } }));
      expect(response.status).toBe(200);
      expect(response.headers.get("Content-Type")).toContain("text/markdown");
      const body = await response.text();
      expect(body.startsWith("# ")).toBe(true);
      expect(body.length).toBeGreaterThan(200);
    });
  }

  it("serves the cash-reserve note production markdown was missing", async () => {
    const response = markdownHandler(
      new Request("https://buildwithporter.com/blog/how-much-cash-should-your-business-hold", {
        headers: { Accept: "text/markdown" },
      }),
    );
    expect(response.status).toBe(200);
    const body = await response.text();
    expect(body).toContain("# How much cash should your business actually hold?");
    expect(body).toContain("The five buckets a cash buffer covers");
  });

  it("returns markdown 404 for an unknown note", async () => {
    const response = markdownHandler(
      new Request("https://buildwithporter.com/blog/not-a-note", { headers: { Accept: "text/markdown" } }),
    );
    expect(response.status).toBe(404);
  });

  it("publishes the November 2 note with Michael's byline and share image", async () => {
    const post = getPostBySlug("get-paid-on-time");
    expect(post?.title).toBe("How to get paid on time without chasing your customers");
    expect(post?.date).toBe("2026-11-02");
    expect(post?.author).toBe("Michael Fajardo");
    expect(post?.description).toBe(
      "A simple weekly routine for owners who are tired of following up on late invoices, and how to keep the relationship intact when you do.",
    );
    expect(post?.rawBody).toContain("**Bill the day the work is done.**");
    expect(post?.rawBody).toContain("> Hi Sarah, hope the new space is coming together.");
    expect(post?.htmlBody).toContain("<blockquote>");
    expect(post?.seoTitle).toBe("How to Get Paid on Time: A Weekly Invoice Routine | Porter");
    expect(post?.description.length).toBe(135);
    expect(post?.summary).toBe(
      "To get paid on time, bill the day the work is done, match every payment each week, send a friendly reminder before the due date, follow up on a fixed schedule, and put a payment link on every invoice.",
    );
    expect(post?.htmlBody).toContain('<h2 id="where-the-money-gets-stuck">');
    expect(post?.htmlBody).toContain(
      '<h2 id="how-do-you-follow-up-on-a-late-invoice-without-hurting-the-relationship">',
    );
    expect(post?.htmlBody).toContain('href="/services"');
    expect(post?.htmlBody).toContain('href="/financial-health-audit"');
    expect(post?.faqs).toHaveLength(4);

    const copy = `${post?.title}\n${post?.description}\n${post?.rawBody}`;
    expect(copy).not.toContain("—");
    for (const banned of [
      /\bAI\b/,
      /\bagents?\b/i,
      /\bautomat/i,
      /machine learning/i,
      /\bLLM\b/,
      /\bMCP\b/,
      /copilot/i,
      /\bdebits?\b/i,
      /\bcredits?\b/i,
      /\bGAAP\b/,
      /journal entr/i,
      /reconcil/i,
      /\bmargins?\b/i,
      /unit economics/i,
    ]) {
      expect(copy).not.toMatch(banned);
    }

    expect(pngSize("public/blog/get-paid-on-time-og.png")).toEqual({ width: 1200, height: 630 });
    expect(pngSize("public/blog/get-paid-on-time-hero.png").width).toBeGreaterThan(1000);
    expect(pngSize("public/blog/get-paid-on-time-thumb.png").width).toBeGreaterThan(600);

    const html = renderToString(
      <MemoryRouter initialEntries={["/blog/get-paid-on-time"]}>
        <Routes>
          <Route path="/blog/:slug" element={<BlogPost />} />
        </Routes>
      </MemoryRouter>,
    );
    expect(html).toContain("<title>How to Get Paid on Time: A Weekly Invoice Routine | Porter</title>");
    expect(html).toContain("<h1 class=\"blog-post__title\">How to get paid on time without chasing your customers</h1>");
    expect(html).toContain("To get paid on time, bill the day the work is done, match every payment each week");
    expect(html).toContain("How do I get customers to pay invoices on time?");
    expect(html).toContain("Should I outsource accounts receivable?");
    expect(html).toContain('"datePublished":"2026-11-02"');
    expect(html).toContain('"dateModified":"2026-11-02"');
    expect(html).toContain('"@id":"https://buildwithporter.com/#organization"');
    expect(html).toContain('"@type":"FAQPage"');
    expect(html).toContain("Michael Fajardo");
    expect(html).toContain("November 2, 2026");
    expect(html).toContain('property="og:title"');
    expect(html).toContain('property="og:description"');
    expect(html).toContain('property="og:image" content="https://buildwithporter.com/blog/get-paid-on-time-og.png"');
    expect(html).toContain('name="twitter:card" content="summary_large_image"');
    expect(html).toContain('name="twitter:image" content="https://buildwithporter.com/blog/get-paid-on-time-og.png"');
    expect(html).toContain('rel="alternate" type="text/markdown"');
    expect(html).toContain("Where the money gets stuck");
    expect(html).toContain("Bill the day the work is done.");

    const markdown = await markdownHandler(
      new Request("https://buildwithporter.com/blog/get-paid-on-time", { headers: { Accept: "text/markdown" } }),
    ).text();
    expect(markdown).toContain("By Michael Fajardo, November 2, 2026.");
    expect(markdown).toContain("Most owners I talk to have the same story about late invoices.");
  });

  it("publishes the November 16 catch-up note with the approved copy, FAQ, and share image", async () => {
    const post = getPostBySlug("how-to-catch-up-on-bookkeeping");
    expect(post?.title).toBe("Catch-up bookkeeping: how to catch up on books that are months behind");
    expect(post?.seoTitle).toBe("Catch-Up Bookkeeping: How to Catch Up on Books Months Behind | Porter");
    expect(post?.date).toBe("2026-11-16");
    expect(post?.dateModified).toBe("2026-12-30");
    expect(post?.author).toBe("Michael Fajardo");
    expect(post?.description).toBe(
      "Catch-up bookkeeping for books that are months or a year behind: reconcile every account, clear stale items, close each month in order, then keep the books current.",
    );
    expect(post?.summary).toContain("How to rebuild the books you can file taxes from, then keep them current.");
    expect(post?.summary).toContain("start by reconciling every bank and card account to its statements");
    expect(post?.faqs).toHaveLength(6);
    expect(post?.rawBody).toContain("[how to get paid on time](/blog/get-paid-on-time)");
    expect(post?.rawBody).toContain(
      "[consolidated financials across multiple LLCs](/blog/consolidated-financials-multiple-llcs)",
    );
    expect(post?.rawBody).toContain(
      "[fractional CFO vs controller vs bookkeeper](/guides/fractional-cfo-vs-controller-vs-bookkeeper)",
    );
    expect(post?.rawBody).toContain("[free financial health audit](/financial-health-audit)");
    expect(post?.rawBody).toContain("[FAQ](/faq)");
    expect(post?.rawBody).toContain("[Talk to Porter](https://buildwithporter.com)");
    expect(`${post?.title}\n${post?.description}\n${post?.summary}\n${post?.rawBody}`).not.toContain("—");

    expect(pngSize("public/blog/how-to-catch-up-on-bookkeeping-og.png")).toEqual({ width: 1200, height: 630 });
    expect(pngSize("public/blog/how-to-catch-up-on-bookkeeping-hero.png").width).toBeGreaterThan(1000);
    expect(pngSize("public/blog/how-to-catch-up-on-bookkeeping-thumb.png").width).toBeGreaterThan(600);

    const html = renderToString(
      <MemoryRouter initialEntries={["/blog/how-to-catch-up-on-bookkeeping"]}>
        <Routes>
          <Route path="/blog/:slug" element={<BlogPost />} />
        </Routes>
      </MemoryRouter>,
    );
    expect(html).toContain("<title>Catch-Up Bookkeeping: How to Catch Up on Books Months Behind | Porter</title>");
    expect(html).toContain(
      '<h1 class="blog-post__title">Catch-up bookkeeping: how to catch up on books that are months behind</h1>',
    );
    expect(html).toContain("November 16, 2026");
    expect(html).toContain('"datePublished":"2026-11-16"');
    expect(html).toContain('"dateModified":"2026-12-30"');
    expect(html).toContain('"@id":"https://buildwithporter.com/#organization"');
    expect(html).toContain('"@type":"FAQPage"');
    expect(html).toContain("How long does it take to catch up?");
    expect(html).toContain("Should I clean up one year at a time?");
    expect(html).toContain('property="og:image" content="https://buildwithporter.com/blog/how-to-catch-up-on-bookkeeping-og.png"');
    expect(html).toContain('name="twitter:card" content="summary_large_image"');
    expect(html).toContain('name="twitter:image" content="https://buildwithporter.com/blog/how-to-catch-up-on-bookkeeping-og.png"');
    expect(html).toContain('href="/blog/get-paid-on-time"');
    expect(html).toContain('href="/blog/consolidated-financials-multiple-llcs"');
    expect(html).toContain('href="/guides/fractional-cfo-vs-controller-vs-bookkeeper"');
    expect(html).toContain('href="/financial-health-audit"');
    expect(html).toContain('href="/faq"');
    expect(html).toContain('href="https://buildwithporter.com"');
    expect(html).toContain("Talk to Porter");
    expect(html).not.toContain("LinkedIn caption");
    expect(html).not.toContain("Personal post idea");

    const markdown = await markdownHandler(
      new Request("https://buildwithporter.com/blog/how-to-catch-up-on-bookkeeping", {
        headers: { Accept: "text/markdown" },
      }),
    ).text();
    expect(markdown).toContain("By Michael Fajardo, November 16, 2026.");
    expect(markdown).toContain("Most owners don't put the books off on purpose.");
    expect(markdown).toContain("## FAQ");
  });

  it("publishes the November 23 acquisition checklist with the approved copy, FAQ, and share image", async () => {
    const post = getPostBySlug("finance-checklist-after-acquiring-a-business");
    expect(post?.title).toBe("You closed the deal, and now the books you inherited are yours to trust");
    expect(post?.seoTitle).toBe("Accounting Checklist After Acquiring a Business | Porter");
    expect(post?.date).toBe("2026-11-23");
    expect(post?.dateModified).toBe("2026-11-23");
    expect(post?.author).toBe("Michael Fajardo");
    expect(post?.description).toBe(
      "After buying a business, take over bank and card access, tie the opening balance sheet to the deal, pick cash or accrual, and close monthly by day 100.",
    );
    expect(post?.description.length).toBe(151);
    expect(post?.summary).toContain(
      "How to rebuild trust in the numbers in the first 100 days, then close every month from there.",
    );
    expect(post?.summary).toContain("get your own access to every bank and card account");
    expect(post?.faqs).toHaveLength(4);
    expect(post?.rawBody).toContain("[how to catch up on bookkeeping](/blog/how-to-catch-up-on-bookkeeping)");
    expect(post?.rawBody).toContain(
      "[consolidated financials across multiple LLCs](/blog/consolidated-financials-multiple-llcs)",
    );
    expect(post?.rawBody).toContain("[multi-entity](/multi-entity)");
    expect(post?.rawBody).toContain(
      "[guide to fractional CFO vs controller vs bookkeeper](/guides/fractional-cfo-vs-controller-vs-bookkeeper)",
    );
    expect(post?.rawBody).toContain("[financial health audit](/financial-health-audit)");
    expect(post?.rawBody).toContain("[search funds](/search-funds)");
    expect(post?.rawBody).toContain("[Talk to Porter](/)");
    expect(`${post?.title}\n${post?.description}\n${post?.summary}\n${post?.rawBody}`).not.toContain("—");

    expect(pngSize("public/blog/finance-checklist-after-acquiring-a-business-og.png")).toEqual({
      width: 1200,
      height: 630,
    });
    expect(pngSize("public/blog/finance-checklist-after-acquiring-a-business-hero.png").width).toBeGreaterThan(1000);
    expect(pngSize("public/blog/finance-checklist-after-acquiring-a-business-thumb.png").width).toBeGreaterThan(600);

    const html = renderToString(
      <MemoryRouter initialEntries={["/blog/finance-checklist-after-acquiring-a-business"]}>
        <Routes>
          <Route path="/blog/:slug" element={<BlogPost />} />
        </Routes>
      </MemoryRouter>,
    );
    expect(html).toContain("<title>Accounting Checklist After Acquiring a Business | Porter</title>");
    expect(html).toContain(
      '<h1 class="blog-post__title">You closed the deal, and now the books you inherited are yours to trust</h1>',
    );
    expect(html).toContain("November 23, 2026");
    expect(html).toContain('"datePublished":"2026-11-23"');
    expect(html).toContain('"dateModified":"2026-11-23"');
    expect(html).toContain('"@id":"https://buildwithporter.com/#organization"');
    expect(html).toContain('"@type":"FAQPage"');
    expect(html).toContain("How long does finance setup take after an acquisition?");
    expect(html).toContain("What should my first monthly report include?");
    expect(html).toContain(
      'property="og:image" content="https://buildwithporter.com/blog/finance-checklist-after-acquiring-a-business-og.png"',
    );
    expect(html).toContain('name="twitter:card" content="summary_large_image"');
    expect(html).toContain(
      'name="twitter:image" content="https://buildwithporter.com/blog/finance-checklist-after-acquiring-a-business-og.png"',
    );
    expect(html).toContain('href="/blog/how-to-catch-up-on-bookkeeping"');
    expect(html).toContain('href="/blog/consolidated-financials-multiple-llcs"');
    expect(html).toContain('href="/multi-entity"');
    expect(html).toContain('href="/guides/fractional-cfo-vs-controller-vs-bookkeeper"');
    expect(html).toContain('href="/financial-health-audit"');
    expect(html).toContain('href="/search-funds"');
    expect(html).toContain('href="/"');
    expect(html).toContain("Talk to Porter");
    expect(html).not.toContain("LinkedIn caption");
    expect(html).not.toContain("Personal post idea");

    const markdown = await markdownHandler(
      new Request("https://buildwithporter.com/blog/finance-checklist-after-acquiring-a-business", {
        headers: { Accept: "text/markdown" },
      }),
    ).text();
    expect(markdown).toContain("By Michael Fajardo, November 23, 2026.");
    expect(markdown).toContain("A few weeks after you close, the seller's bookkeeper is usually winding down");
    expect(markdown).toContain("## FAQ");
  });

  it("publishes the November 30 month-end close checklist with the approved copy, FAQ, and share image", async () => {
    const post = getPostBySlug("month-end-close-checklist-small-business");
    expect(post?.title).toBe("If you only close your books at tax time, every other month is a guess");
    expect(post?.seoTitle).toBe("Month-End Close Checklist for Small Businesses | Porter");
    expect(post?.date).toBe("2026-11-30");
    expect(post?.dateModified).toBe("2026-11-30");
    expect(post?.author).toBe("Michael Fajardo");
    expect(post?.description).toBe(
      "To close the books each month, reconcile every bank and card account, clear accounts that should be zero, book accruals and explain swings vs last month.",
    );
    expect(post?.description.length).toBe(153);
    expect(post?.summary).toContain(
      "A month-end checklist for owners who only close at tax time, and then have to rebuild the year when someone asks.",
    );
    expect(post?.summary).toContain("reconcile every bank and card account to its statement");
    expect(post?.faqs).toHaveLength(4);
    expect(post?.rawBody).toContain("[how to catch up on bookkeeping](/blog/how-to-catch-up-on-bookkeeping)");
    expect(post?.rawBody).toContain(
      "[consolidated financials across multiple LLCs](/blog/consolidated-financials-multiple-llcs)",
    );
    expect(post?.rawBody).toContain("[multi-entity](/multi-entity)");
    expect(post?.rawBody).toContain(
      "[the accounting checklist after acquiring a business](/blog/finance-checklist-after-acquiring-a-business)",
    );
    expect(post?.rawBody).toContain(
      "[guide to fractional CFO vs controller vs bookkeeper](/guides/fractional-cfo-vs-controller-vs-bookkeeper)",
    );
    expect(post?.rawBody).toContain("[financial health audit](/financial-health-audit)");
    expect(post?.rawBody).toContain("[Talk to Porter](/)");
    expect(`${post?.title}\n${post?.description}\n${post?.summary}\n${post?.rawBody}`).not.toContain("—");

    expect(pngSize("public/blog/month-end-close-checklist-small-business-og.png")).toEqual({
      width: 1200,
      height: 630,
    });
    expect(pngSize("public/blog/month-end-close-checklist-small-business-hero.png").width).toBeGreaterThan(1000);
    expect(pngSize("public/blog/month-end-close-checklist-small-business-thumb.png").width).toBeGreaterThan(600);

    const html = renderToString(
      <MemoryRouter initialEntries={["/blog/month-end-close-checklist-small-business"]}>
        <Routes>
          <Route path="/blog/:slug" element={<BlogPost />} />
        </Routes>
      </MemoryRouter>,
    );
    expect(html).toContain("<title>Month-End Close Checklist for Small Businesses | Porter</title>");
    expect(html).toContain(
      '<h1 class="blog-post__title">If you only close your books at tax time, every other month is a guess</h1>',
    );
    expect(html).toContain("November 30, 2026");
    expect(html).toContain('"datePublished":"2026-11-30"');
    expect(html).toContain('"dateModified":"2026-11-30"');
    expect(html).toContain('"name":"Michael Fajardo"');
    expect(html).toContain('"sameAs":"https://www.linkedin.com/in/michaelfajardo"');
    expect(html).toContain('"@id":"https://buildwithporter.com/#organization"');
    expect(html).toContain('"@type":"FAQPage"');
    expect(html).toContain("How long should a month-end close take?");
    expect(html).toContain("Can I close the books myself in QuickBooks?");
    expect(html).toContain(
      'property="og:image" content="https://buildwithporter.com/blog/month-end-close-checklist-small-business-og.png"',
    );
    expect(html).toContain('name="twitter:card" content="summary_large_image"');
    expect(html).toContain(
      'name="twitter:image" content="https://buildwithporter.com/blog/month-end-close-checklist-small-business-og.png"',
    );
    expect(html).toContain('href="/blog/how-to-catch-up-on-bookkeeping"');
    expect(html).toContain('href="/blog/consolidated-financials-multiple-llcs"');
    expect(html).toContain('href="/multi-entity"');
    expect(html).toContain('href="/blog/finance-checklist-after-acquiring-a-business"');
    expect(html).toContain('href="/guides/fractional-cfo-vs-controller-vs-bookkeeper"');
    expect(html).toContain('href="/financial-health-audit"');
    expect(html).toContain('href="/"');
    expect(html).toContain("Talk to Porter");
    expect(html).not.toContain("LinkedIn caption");
    expect(html).not.toContain("Personal post idea");

    const markdown = await markdownHandler(
      new Request("https://buildwithporter.com/blog/month-end-close-checklist-small-business", {
        headers: { Accept: "text/markdown" },
      }),
    ).text();
    expect(markdown).toContain("By Michael Fajardo, November 30, 2026.");
    expect(markdown).toContain("A bank, an investor or a buyer asks for numbers");
    expect(markdown).toContain("## FAQ");
  });

  it("publishes the December 7 CFO planning note with the approved copy, FAQ, and share image", async () => {
    const post = getPostBySlug("when-does-a-small-business-need-a-cfo");
    expect(post?.title).toBe("Your books are finally clean, and now the questions are about next year");
    expect(post?.seoTitle).toBe("When Does a Small Business Need a CFO? | Porter");
    expect(post?.date).toBe("2026-12-07");
    expect(post?.dateModified).toBe("2026-12-07");
    expect(post?.author).toBe("Michael Fajardo");
    expect(post?.description).toBe(
      "A small business needs a CFO once it must plan ahead, like forecasting cash, budgeting the year, borrowing or preparing to sell, on books that close monthly.",
    );
    expect(post?.description.length).toBe(157);
    expect(post?.summary).toContain(
      "How to tell when your business has outgrown a bookkeeper, and what a fractional CFO should hand you every month.",
    );
    expect(post?.summary).toContain("The short answer: A small business needs CFO-level help");
    expect(post?.faqs).toHaveLength(4);
    expect(post?.rawBody).toContain(
      "[guide to fractional CFO vs controller vs bookkeeper](/guides/fractional-cfo-vs-controller-vs-bookkeeper)",
    );
    expect(post?.rawBody).toContain(
      "[month-end close checklist for small businesses](/blog/month-end-close-checklist-small-business)",
    );
    expect(post?.rawBody).toContain("[how to catch up on bookkeeping](/blog/how-to-catch-up-on-bookkeeping)");
    expect(post?.rawBody).toContain("[financial health audit](/financial-health-audit)");
    expect(post?.rawBody).toContain("[multi-entity](/multi-entity)");
    expect(post?.rawBody).toContain("[search funds](/search-funds)");
    expect(post?.rawBody).toContain("[Talk to Porter](/)");
    expect(post?.rawBody).not.toContain("https://buildwithporter.com");
    expect(`${post?.title}\n${post?.description}\n${post?.summary}\n${post?.rawBody}`).not.toContain("—");

    expect(pngSize("public/blog/when-does-a-small-business-need-a-cfo-og.png")).toEqual({
      width: 1200,
      height: 630,
    });
    expect(pngSize("public/blog/when-does-a-small-business-need-a-cfo-hero.png").width).toBeGreaterThan(1000);
    expect(pngSize("public/blog/when-does-a-small-business-need-a-cfo-thumb.png").width).toBeGreaterThan(600);

    const html = renderToString(
      <MemoryRouter initialEntries={["/blog/when-does-a-small-business-need-a-cfo"]}>
        <Routes>
          <Route path="/blog/:slug" element={<BlogPost />} />
        </Routes>
      </MemoryRouter>,
    );
    expect(html).toContain("<title>When Does a Small Business Need a CFO? | Porter</title>");
    expect(html).toContain(
      '<h1 class="blog-post__title">Your books are finally clean, and now the questions are about next year</h1>',
    );
    expect(html).toContain("December 7, 2026");
    expect(html).toContain('"datePublished":"2026-12-07"');
    expect(html).toContain('"dateModified":"2026-12-07"');
    expect(html).toContain('"name":"Michael Fajardo"');
    expect(html).toContain('"sameAs":"https://www.linkedin.com/in/michaelfajardo"');
    expect(html).toContain('"@id":"https://buildwithporter.com/#organization"');
    expect(html).toContain('"@type":"FAQPage"');
    expect(html).toContain("Is a fractional CFO worth it for a small business?");
    expect(html).toContain("When should I start budgeting for next year?");
    expect(html).toContain(
      'property="og:image" content="https://buildwithporter.com/blog/when-does-a-small-business-need-a-cfo-og.png"',
    );
    expect(html).toContain('name="twitter:card" content="summary_large_image"');
    expect(html).toContain(
      'name="twitter:image" content="https://buildwithporter.com/blog/when-does-a-small-business-need-a-cfo-og.png"',
    );
    expect(html).toContain('href="/guides/fractional-cfo-vs-controller-vs-bookkeeper"');
    expect(html).toContain('href="/blog/month-end-close-checklist-small-business"');
    expect(html).toContain('href="/blog/how-to-catch-up-on-bookkeeping"');
    expect(html).toContain('href="/financial-health-audit"');
    expect(html).toContain('href="/multi-entity"');
    expect(html).toContain('href="/search-funds"');
    expect(html).toContain('href="/"');
    expect(html).toContain("Talk to Porter");
    expect(html).not.toContain("DRAFT ONLY");
    expect(html).not.toContain("target_queries");

    const markdown = await markdownHandler(
      new Request("https://buildwithporter.com/blog/when-does-a-small-business-need-a-cfo", {
        headers: { Accept: "text/markdown" },
      }),
    ).text();
    expect(markdown).toContain("By Michael Fajardo, December 7, 2026.");
    expect(markdown).toContain("December is when a lot of owners sit down to plan the next year");
    expect(markdown).toContain("## FAQ");
  });
});
