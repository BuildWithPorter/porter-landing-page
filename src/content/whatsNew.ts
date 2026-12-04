// What's New: Porter's product release notes. One entry per release, newest first.
// Copy follows the site rules in CLAUDE.md (no AI or automation wording, operator language, no em dashes).

export type ReleaseBenefit = { title: string; body: string };
export type ReleaseExample = { question: string; path: string[] };

export type Release = {
  slug: string;
  title: string;
  /** ISO date the release was announced. */
  date: string;
  /** One sentence for the list page, meta description and Markdown index. */
  dek: string;
  /** Short label shown above the title. */
  label: string;
  video: { mp4: string; poster: string; captions: string; width: number; height: number; durationSeconds: number };
  /** Two or three sentences: what the feature does. */
  summary: string;
  /** Before and after, as short steps. */
  compare: { without: string[]; with: string[] };
  benefits: ReleaseBenefit[];
  /** Questions to try, and the screens Porter takes you through. */
  examples: ReleaseExample[];
  /** Related demonstration in the use-case collection. */
  useCaseSlug?: string;
};

export const RELEASES: Release[] = [
  {
    slug: "ask-porter-shows-you-the-way",
    title: "Ask Porter where anything is. It takes you there.",
    date: "2026-12-03",
    label: "New in Porter",
    dek: "Ask Porter where something is or how to do something, and Porter takes you to the right screen and walks you through it, with your conversation open beside you.",
    video: {
      mp4: "/whats-new/ask-porter-shows-you-the-way/ask-porter-shows-you-the-way.mp4",
      poster: "/whats-new/ask-porter-shows-you-the-way/ask-porter-shows-you-the-way-poster.jpg",
      captions: "/whats-new/ask-porter-shows-you-the-way/ask-porter-shows-you-the-way.vtt",
      width: 1920,
      height: 1080,
      durationSeconds: 54,
    },
    summary: "Type where you want to go or what you want to do, in your own words. Porter moves to the right screen, sets things like the date range, and shows each step as it goes. Your conversation stays open beside you.",
    compare: {
      without: ["Search the help center", "Email support", "Wait for a reply"],
      with: ["Ask Porter in your own words", "Porter opens the right screen", "See each step on the way"],
    },
    benefits: [
      { title: "Find anything", body: "Any report or setting, without leaving Porter." },
      { title: "No tickets", body: "Skip the help articles, the support emails and the waiting." },
      { title: "Learn as you go", body: "Watch the steps once, and next time you know the way." },
    ],
    examples: [
      { question: "Show me my profit and loss for Q2 2026.", path: ["Reports", "Profit and Loss", "Apr 1 to Jun 30, 2026"] },
      { question: "Where do I connect a new bank account?", path: ["Settings", "Connections", "Integrations"] },
    ],
    useCaseSlug: "just-ask-porter",
  },
];

export function releaseBySlug(slug: string | undefined) {
  return RELEASES.find(release => release.slug === slug);
}

export function formatReleaseDate(iso: string) {
  // Reason: parse at local noon so US time zones do not shift the calendar day.
  return new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

/** Plain-text copy of a release, used for the Markdown alternate and the copy-rule test. */
export function releaseText(release: Release): string[] {
  return [
    release.title, release.dek, release.label, release.summary,
    ...release.compare.without, ...release.compare.with,
    ...release.benefits.flatMap(item => [item.title, item.body]),
    ...release.examples.flatMap(item => [item.question, ...item.path]),
  ];
}
