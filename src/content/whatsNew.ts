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
  headings?: { summary: string; benefits: string; try: string; path: string };
  videoNote?: string;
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
    slug: "automation-library",
    title: "Why wait for a statement to find a $2,000 charge?",
    date: "2026-12-13",
    label: "Automations / Library",
    dek: "A restaurant owner usually paid about $80 in processing fees. The time she was charged more than $2,000, she found out weeks later. Now you can ask Porter to flag a jump like that the day it happens.",
    video: {
      mp4: "/whats-new/automation-library/automation-library.mp4",
      poster: "/whats-new/automation-library/automation-library-poster.jpg",
      captions: "/whats-new/automation-library/automation-library.vtt",
      width: 1920,
      height: 1080,
      durationSeconds: 170,
    },
    videoNote: "Filmed in a demo company with waiting time shortened. The email is a separate test with fictional purchases. The recorded check returned incomplete results.",
    headings: { summary: "What would you want to know today?", benefits: "What can Porter check for you?", try: "Set up your first spending alert.", path: "Your next steps" },
    summary: "If a supplier raises the price of a case of tomatoes, you want to know before you pay the invoice. If a cook forgets a receipt, you may just want someone to ask the cook for it. That’s why we left the choice to you. Open Automations and choose Library. Pick a check, tell Porter who should hear about it and decide how often it should run.",
    compare: {
      without: ["Wait for the statement", "Look up what you usually pay", "Track down the last charge"],
      with: ["Choose a check from the library", "Set the schedule and details in chat", "Review the alert when something looks off"],
    },
    benefits: [
      { title: "Unusual transaction alert", body: "Spot a new payee, a possible duplicate or a jump in a regular charge. If a purchase looks personal, Porter asks you to confirm. The alert leaves your books untouched." },
      { title: "Vendor price check", body: "Did you buy more cases or pay more per case? Compare the unit price on a supplier invoice with the agreed or recent price before paying." },
      { title: "Weekly owner digest", body: "Start Monday with cash, card balances, bills coming due and money to collect. Figures are preliminary while the books are open." },
      { title: "Revenue drop alert", body: "A busy store can hide a slowdown at another. Porter compares each Tuesday with typical Tuesdays and flags a drop of 20% by default. Check for missing sales data before you act." },
      { title: "Missing receipt chaser", body: "The Wednesday check looks for eligible card purchases over $75 missing a receipt for at least two days. Cardholders can reply with a photo. You get the remaining list." },
      { title: "AR and collections", body: "See unpaid invoices by age, check for deposits that may already cover them and review draft follow-ups. Confirm the payment status and recipient before sending." },
    ],
    examples: [
      { question: "How does the unusual transaction alert work, and what can I change?", path: ["Open Unusual transaction alert", "Select the sparkle", "Review 9 a.m. and 4 p.m.", "Confirm your time zone"] },
      { question: "Use the unusual transaction alert template to create My spend check. Run daily at 2 PM Eastern. Include the usual vendor amount and last charge date. Email only me. Keep it off until I review it.", path: ["Review time and recipients", "Approve the copy", "Open Custom and turn it on", "Select Run now"] },
    ],
    useCaseSlug: "set-a-policy-once",
  },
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
