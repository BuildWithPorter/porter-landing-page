import { SITE_PAGES, SERVICES } from "../src/content/sitePages.js";
import { CASES } from "../src/content/proof.js";
import { securityFaq } from "../src/legal/securityContent.js";
import { FAQS } from "../src/content/faq.js";
import { USE_CASES } from "../src/content/useCases.js";
import { RELEASES } from "../src/content/whatsNew.js";
import { BLOG_MARKDOWN_PAGES } from "../src/blog/markdownPages.js";
import { TOPIC_PAGES, sectionMarkdown, topicMarkdownBody } from "../src/content/topicPages.js";
import { INDUSTRIES } from "../src/industries/index.js";
import { BOOKS_CLEANUP_FAQS, BOOKS_CLEANUP_INTRO, BOOKS_CLEANUP_SECTIONS, BOOKS_CLEANUP_SERVICE_DESCRIPTION } from "../src/content/booksCleanupFaq.js";

type MarkdownPage = {
  title: string;
  body: string[];
};

const MARKDOWN_HEADERS = {
  "Content-Type": "text/markdown; charset=utf-8",
  "Cache-Control": "public, max-age=300, s-maxage=3600",
  Vary: "Accept, Accept-Encoding",
  Link: '</llms.txt>; rel="describedby"; type="text/markdown"',
};

const PAGES: Record<string, MarkdownPage> = {
  "/services": { title: "What Porter does", body: [SITE_PAGES["/services"].description, ...SERVICES.flatMap(item => [`\n## ${item.title}`, item.body])] },
  "/what-we-solve": { title: "What we solve", body: [SITE_PAGES["/what-we-solve"].description, "Porter helps operators understand their numbers, retain business context, collect money owed, and see multiple companies together.", "[Explore our services](https://buildwithporter.com/services)"] },
  "/why-porter": { title: "Why Porter", body: [SITE_PAGES["/why-porter"].description, ...CASES.flatMap(item => [`\n## ${item.kind}`, item.body]), "\n## Common questions", ...[...FAQS, securityFaq].flatMap(item => [`\n### ${item.q}`, item.a])] },
  "/use-cases": { title: "Our software: See Porter work", body: [SITE_PAGES["/use-cases"].description, ...USE_CASES.map(item => `- [${item.title}](https://buildwithporter.com/use-cases/${item.slug}): ${item.result}`)] },
  "/whats-new": { title: "What's New in Porter", body: ["> New in Porter: product releases, what each one does, and how it helps you run your finances.", "", ...RELEASES.map(item => `- [${item.title}](https://buildwithporter.com/whats-new/${item.slug}) (${item.date}): ${item.dek}`)] },
  ...Object.fromEntries(RELEASES.map(item => [`/whats-new/${item.slug}`, { title: item.title, body: [item.dek, "", "## What it does", item.summary, "", "Without Porter: " + item.compare.without.join(", ") + ".", "With Porter: " + item.compare.with.join(", ") + ".", "", "## What it helps you do", ...item.benefits.map(b => `- **${b.title}.** ${b.body}`), "", "## Try it", ...item.examples.map(e => item.slug === "ask-porter-about-a-chart" ? `- "${e.question}"` : `- "${e.question}" Porter takes you to ${e.path.join(", then ")}.`), "", `[Watch the video](https://buildwithporter.com${item.video.mp4})`, "", "[See everything new in Porter](https://buildwithporter.com/whats-new)"] }])),
  ...Object.fromEntries(USE_CASES.map(item => [`/use-cases/${item.slug}`, { title: item.title, body: ["## Without Porter", item.before, "", "## With Porter", item.during, "", "## The result", item.result, "", "[Explore all use cases](https://buildwithporter.com/use-cases)"] }])),
  "/": {
    title: "Porter",
    body: [
      "> Porter gives you an enterprise-grade finance team and a modern accounting software built for the AI age, at a fraction of the cost.",
      "",
      "## Explore Porter",
      ...Object.entries(SITE_PAGES).map(([path, page]) => `- [${page.label}](https://buildwithporter.com${path}): ${page.description}`),
      "",
      "## Primary Resources",
      "- [Developers](https://buildwithporter.com/developers): API, MCP, authentication, and agent integration resources",
      "- [llms.txt](https://buildwithporter.com/llms.txt): agent instructions and canonical links",
      "- [Sitemap](https://buildwithporter.com/sitemap.xml): public URL inventory",
      "- [Support](https://buildwithporter.com/support): human support channel",
    ],
  },
  "/developers": {
    title: "Porter Developers",
    body: [
      "> Developer resources for integrating with Porter's accounting workflow platform.",
      "",
      "## Agent Entrypoints",
      "- [OpenAPI](https://buildwithporter.com/openapi.json): REST schema and OAuth scopes",
      "- [API Docs](https://api.buildwithporter.com/docs): interactive documentation",
      "- [MCP Metadata](https://api.buildwithporter.com/.well-known/oauth-protected-resource/mcp): protected-resource metadata",
      "- [MCP Endpoint](https://api.buildwithporter.com/mcp): approved-client MCP surface",
      "- [llms.txt](https://buildwithporter.com/llms.txt): when-to-use guidance",
      "- [llms-full.txt](https://buildwithporter.com/llms-full.txt): service, industry, use-case, and blog pages",
    ],
  },
  "/support": {
    title: "Porter Support",
    body: [
      "> Support resources for Porter users and integrators.",
      "",
      "## Contact",
      "- [Support](mailto:support@buildwithporter.com): product and developer support",
      "- [Security](mailto:security@buildwithporter.com): security reporting",
    ],
  },
  "/security": {
    title: "Porter Security",
    body: [
      "> Security information and reporting channel for Porter.",
      "",
      "## Links",
      "- [Security page](https://buildwithporter.com/security): public security posture",
      "- [Security contact](mailto:security@buildwithporter.com): vulnerability reporting",
    ],
  },
  ...Object.fromEntries(TOPIC_PAGES.map((page) => [page.path, { title: page.h1, body: topicMarkdownBody(page) }])),
  "/books-cleanup": {
    title: "QuickBooks Online cleanup and catch-up bookkeeping",
    body: [
      BOOKS_CLEANUP_SERVICE_DESCRIPTION,
      "",
      "## Catch up",
      "Every bank and card account reconciled. Categories fixed. Missing months filled in. Nothing left in \"uncategorized.\" Loans and equipment recorded properly.",
      "",
      "## Keep it current",
      "A monthly close, so the books never fall behind again and you start every month knowing where you stand.",
      "",
      "## How long it takes",
      "Less than 2 weeks from the day we have access to your books and your documents, whether you're two months behind or several years. We tell you on the first call exactly what we need.",
      "",
      "## What we don't do",
      "We don't prepare tax returns, and we don't replace your accountant. We hand them books they can work from.",
      "",
      BOOKS_CLEANUP_INTRO,
      "",
      ...BOOKS_CLEANUP_SECTIONS.flatMap(({ title, blocks }) => sectionMarkdown({ kind: "blocks", title, blocks })),
      "## Common questions",
      ...BOOKS_CLEANUP_FAQS.flatMap((item) => [`\n### ${item.q}`, item.a]),
    ],
  },
  "/sale-ready": {
    title: "Sale-ready books",
    body: [
      "Porter cleans up your books in less than 2 weeks and keeps them current until you close, so diligence starts from numbers you can stand behind.",
      "",
      "## Clean up",
      "Every bank and card account reconciled. Categories fixed. Missing months caught up. The books tied to your bank statements and your filed tax returns.",
      "",
      "## Keep it current",
      "A monthly close, so the numbers stay right through the letter of intent, diligence and closing.",
      "",
      "## What we don't do",
      "We don't sell a quality of earnings report, and we don't certify anything. We get your books into the shape a buyer's accountant expects to find them in.",
    ],
  },
  "/financial-health-audit": {
    title: "Financial health audit",
    body: [
      "Free Financial Health Audit.",
      "",
      "A guided financial health checkup for small businesses, covering cash, profit, unpaid invoices, and the quality of your books.",
    ],
  },
};

for (const industry of INDUSTRIES) {
  PAGES[industry.path] = {
    title: industry.brand,
    body: [
      industry.seo.description,
      "",
      `## ${industry.hero.title}`,
      industry.hero.sub,
      "",
      `## ${industry.pain.title}`,
      ...industry.pain.cards.flatMap((card) => [`### ${card.quote}`, card.body, ""]),
      `## ${industry.does.title}`,
      ...industry.does.items.flatMap((item) => [`### ${item.title}`, item.body, ""]),
      `## ${industry.proof.kind}`,
      industry.proof.body,
      "",
      "## Common questions",
      ...industry.faq.flatMap((item) => [`### ${item.q}`, item.a, ""]),
    ],
  };
}

function parseAcceptedMedia(accept: string) {
  return accept
    .split(",")
    .map((part) => {
      const [media = "", ...params] = part.trim().split(";");
      const qParam = params.find((param) => param.trim().startsWith("q="));
      const q = qParam ? Number.parseFloat(qParam.split("=")[1] ?? "1") : 1;

      return {
        media: media.trim().toLowerCase(),
        q: Number.isFinite(q) ? q : 1,
      };
    })
    .filter((entry) => entry.media);
}

function markdownIsPreferred(accept: string) {
  if (!accept.trim() || accept.includes("*/*")) {
    return false;
  }

  const accepted = parseAcceptedMedia(accept);
  const markdownQ = Math.max(
    ...accepted
      .filter((entry) => entry.media === "text/markdown")
      .map((entry) => entry.q),
    0,
  );
  const htmlQ = Math.max(
    ...accepted
      .filter((entry) => entry.media === "text/html" || entry.media === "application/xhtml+xml")
      .map((entry) => entry.q),
    0,
  );

  return markdownQ > 0 && markdownQ >= htmlQ;
}

const BLOG_MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function blogDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  const name = BLOG_MONTHS[month - 1];
  return name ? `${name} ${day}, ${year}` : iso;
}

// Reason: blog posts live in markdown files the edge runtime cannot read.
// The catalog is generated from those files so each note has a markdown alternate.
function blogPages(): Record<string, MarkdownPage> {
  const ordered = [...BLOG_MARKDOWN_PAGES].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  const pages: Record<string, MarkdownPage> = {
    "/blog": {
      title: "The CFO Playbook",
      body: [
        "> Plain-language writing on bookkeeping, accounting, AR, AP, and the parts of small-business finance nobody else explains honestly. The CFO playbook, from Porter.",
        "",
        ...ordered.map((post) => `- [${post.title}](https://buildwithporter.com/blog/${post.slug}): ${post.description}`),
      ],
    },
  };
  for (const post of ordered) {
    const byline = post.author ? [`By ${post.author}, ${blogDate(post.date)}.`, ""] : [];
    const summary = post.summary ? [post.summary, ""] : [];
    const faqsInBody = post.faqs.length > 0 && post.faqs.every((item) => post.body.includes(item.q));
    const faqs = faqsInBody ? [] : post.faqs.flatMap((item) => [`### ${item.q}`, "", item.a, ""]);
    pages[`/blog/${post.slug}`] = {
      title: post.title,
      body: [
        post.description,
        "",
        ...summary,
        ...byline,
        post.body,
        ...(faqs.length ? ["", "## Common questions", "", ...faqs] : []),
      ],
    };
  }
  return pages;
}

function normalizePath(url: URL) {
  const withoutTrailingSlash = url.pathname.replace(/\/+$/, "");
  return withoutTrailingSlash || "/";
}

// Reason: the full-content build and negotiated responses share the same page registry.
export function markdownDocument(pathname: string): string | null {
  const page = PAGES[pathname];
  if (!page) return null;
  return `# ${page.title}\n\n${page.body.join("\n")}\n`;
}

function markdownResponse(page: MarkdownPage, status = 200) {
  // Reason: AcceptMarkdown clients need an actual Markdown variant plus Vary: Accept so CDN caches do not mix HTML and Markdown.
  return new Response(`# ${page.title}\n\n${page.body.join("\n")}\n`, {
    status,
    headers: MARKDOWN_HEADERS,
  });
}

// Reason: vercel.json routes every Accept header that merely mentions text/markdown here. Browsers,
// SEO checkers and crawlers that list text/markdown beside text/html or */* still want the HTML page,
// and answering them 406 (the previous behavior) made real pages look broken. Serve the static HTML.
async function htmlResponse(req: Request): Promise<Response> {
  const html = await fetch(new URL(new URL(req.url).pathname, req.url), {
    headers: { accept: "text/html", "user-agent": req.headers.get("user-agent") ?? "" },
  });
  const headers = new Headers(html.headers);
  // fetch() already decoded the body, so the upstream encoding/length no longer describe it.
  headers.delete("content-encoding");
  headers.delete("content-length");
  headers.set("Vary", "Accept, Accept-Encoding");
  return new Response(html.body, { status: html.status, headers });
}

function notFound() {
  return markdownResponse(
    {
      title: "Porter 404",
      body: [
        "> The requested Porter URL was not found.",
        "",
        "## Where to look next",
        "- [Sitemap](https://buildwithporter.com/sitemap.xml): public page inventory",
        "- [llms.txt](https://buildwithporter.com/llms.txt): agent instructions and canonical links",
        "- [Developers](https://buildwithporter.com/developers): API, MCP, and authentication resources",
        "- [Support](https://buildwithporter.com/support): contact Porter support",
      ],
    },
    404,
  );
}

export default function handler(req: Request): Response | Promise<Response> {
  const accept = req.headers.get("accept") ?? "";

  if (!markdownIsPreferred(accept)) {
    return htmlResponse(req);
  }

  const path = normalizePath(new URL(req.url));
  const page = blogPages()[path] ?? PAGES[path];

  return page ? markdownResponse(page) : notFound();
}

export const config = { runtime: "edge" };
