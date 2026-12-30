import type { TopicFaq, TopicLink } from "./topicPages.js";

// Reason: /guides and /compare were bare 404s above their child pages. Each index lists
// every topic page under its prefix, so a new guide or comparison appears here without edits.
export type TopicIndex = {
  path: string; title: string; h1: string; description: string;
  /** Comparison block shown under the list of child pages. */
  comparison?: { title: string; intro: string; columns: string[]; rows: string[][] };
  faqs?: TopicFaq[];
  related?: TopicLink[];
};

export const TOPIC_INDEXES: readonly TopicIndex[] = [
  { path: "/guides", title: "Guides | Porter", h1: "Guides", description: "Porter's guides for owners choosing how to run their books, bookkeeping and finance." },
  {
    path: "/compare",
    title: "Porter Compared: Bookkeeping and Accounting Options | Porter",
    h1: "Compare Porter with other bookkeeping and accounting options",
    description: "Compare Porter, a finance team plus modern accounting software, with other ways to get bookkeeping and accounting done, including QuickBooks Live and multi-entity providers.",
    comparison: {
      title: "How does Porter compare with other options?",
      intro: "Porter is a finance team plus modern accounting software. The table compares Porter with common ways small businesses handle their finances. Each option fits different needs.",
      columns: ["Option", "What it usually covers", "Often a fit when"],
      rows: [
        ["Doing it yourself in accounting software", "You record and reconcile your own transactions", "Your business is simple and you have time"],
        ["Independent bookkeeper", "Monthly books and reconciliations", "You want one person who knows your business"],
        ["Bookkeeping service, such as QuickBooks Live (Intuit Expert Full Service Bookkeeping) or Bench", "Monthly categorization, reconciliation and reports", "You mainly need the monthly books done"],
        ["Startup accounting provider, such as Pilot", "Bookkeeping, with tax and advisory options", "You are a startup that wants bookkeeping and tax from one provider"],
        ["AI accounting platform, such as Digits or Puzzle", "AI categorization and reporting, sometimes with an accountant", "You or your accountant want to work in a newer platform"],
        ["Porter", "Bookkeeping and accounting, receivables, payables, payroll oversight, year-end books for your CPA, planning, and consolidated multi-entity reporting", "You want a team to run more of the finance function, or you run several entities"],
      ],
    },
    faqs: [
      {"q": "What are alternatives to Pilot for bookkeeping?", "a": "Alternatives include other bookkeeping services, independent bookkeepers, AI accounting platforms, and a managed finance team such as Porter that covers more than the monthly books."},
      {"q": "Is Porter only software?", "a": "No. Porter is a finance team plus modern accounting software. The team does the work, and the software lets you see, ask about and direct your finances."},
      {"q": "Do I have to leave QuickBooks Online to use Porter?", "a": "No. Connect your existing QuickBooks Online account and have Porter work alongside it, or move your books into Porter."},
    ],
    related: [{ href: "/services", label: "What Porter does" }, { href: "/guides/outsourced-bookkeeping-vs-in-house-vs-software", label: "Outsourced vs in-house vs software" }],
  },
];
