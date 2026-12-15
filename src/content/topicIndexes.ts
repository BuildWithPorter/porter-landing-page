// Reason: /guides and /compare were bare 404s above their child pages. Each index lists
// every topic page under its prefix, so a new guide or comparison appears here without edits.
export type TopicIndex = { path: string; title: string; h1: string; description: string };

export const TOPIC_INDEXES: readonly TopicIndex[] = [
  { path: "/guides", title: "Guides | Porter", h1: "Guides", description: "Porter's guides for owners choosing how to run their books, bookkeeping and finance." },
  { path: "/compare", title: "Comparisons | Porter", h1: "Comparisons", description: "How Porter compares with other ways to get bookkeeping, accounting and multi-entity reporting done." },
];
