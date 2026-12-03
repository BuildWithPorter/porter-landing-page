// What's New: Porter's product release notes. One entry per release, newest first.
// Copy follows the site rules in CLAUDE.md (no AI or automation wording, operator language, no em dashes).

export type ReleaseSection = { heading: string; paragraphs?: string[]; items?: string[] };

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
  sections: ReleaseSection[];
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
    useCaseSlug: "just-ask-porter",
    sections: [
      {
        heading: "What it does",
        paragraphs: [
          "With most software, the moment you get stuck, you leave. You search a help center, email support and wait for a reply.",
          "In Porter, you ask. Type where you want to go or what you want to do, in your own words, and Porter moves to the right screen for you. It opens the page, sets things like the date range, and shows each step as it goes. Your conversation stays open beside you the whole time.",
        ],
      },
      {
        heading: "What it helps you do",
        items: [
          "Find any report or setting without leaving Porter.",
          "Skip the help articles, the support tickets and the waiting.",
          "Learn your way around as you work, so next time you know the way yourself.",
        ],
      },
      {
        heading: "Try it",
        paragraphs: ["Open the chat panel in Porter and ask, for example:"],
        items: [
          "\"Show me my profit and loss for Q2 2026.\" Porter opens Reports, then Profit and Loss, and sets the dates to April through June.",
          "\"Where do I connect a new bank account?\" Porter goes to Settings, then Connections, to the page where your bank accounts are linked.",
        ],
      },
    ],
  },
];

export function releaseBySlug(slug: string | undefined) {
  return RELEASES.find(release => release.slug === slug);
}

export function formatReleaseDate(iso: string) {
  // Reason: parse at local noon so US time zones do not shift the calendar day.
  return new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}
