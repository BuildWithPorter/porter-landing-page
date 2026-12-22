// What's New: Porter's product release notes. One entry per release, newest first.
// Copy follows the site rules in CLAUDE.md (use approved product names, operator language, no em dashes).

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
    slug: "custom-dashboards",
    title: "Custom dashboards in Porter",
    date: "2026-12-22",
    label: "New in Porter",
    dek: "You can now describe the dashboard you want in plain English and have Porter build it for you.",
    video: {
      mp4: "/whats-new/custom-dashboards/walkthrough.mp4",
      poster: "/whats-new/custom-dashboards/walkthrough.jpg",
      captions: "/whats-new/custom-dashboards/walkthrough.vtt",
      width: 1920,
      height: 1080,
      durationSeconds: 54.5
    },
    summary: "Open Porter from your dashboard. Name the view, give it a reporting period and describe what you want to see. Try this request from the video.",
    headings: {
      summary: "Build a dashboard by describing the meeting you want to run",
      benefits: "Use your dashboard",
      try: "Try this request",
      path: "Where to find it"
    },
    compare: {
      without: [
        "Collect reports",
        "Arrange totals",
        "Create a chart"
      ],
      with: [
        "Name the dashboard",
        "Describe your metrics",
        "Open the saved view"
      ]
    },
    benefits: [
      {
        title: "Compare months",
        body: "Compare the bars for July and August. Sales grew, but the gap between revenue and delivery costs nearly disappeared."
      },
      {
        title: "Return to the same view",
        body: "Open the dashboard menu to find Agency Review again. If you want a different period, specify the new dates when you ask Porter to update it."
      }
    ],
    examples: [
      {
        question: "Create a new dashboard called Agency Review for January through September 2026. Show revenue, gross profit and gross margin at the top. Below, chart monthly revenue against cost of goods sold.",
        path: [
          "Dashboards",
          "Agency Review"
        ]
      }
    ],
    useCaseSlug: "reports-by-asking"
  },
  {
    slug: "ask-porter-about-a-chart",
    title: "Ask Porter about a chart",
    date: "2026-12-16",
    label: "New in Porter",
    dek: "Select a chart on your dashboard and ask Porter what changed. Compare months, see which costs moved the most and check the transactions behind the numbers.",
    video: {
      mp4: "/whats-new/ask-porter-about-a-chart/walkthrough.mp4",
      poster: "/whats-new/ask-porter-about-a-chart/walkthrough.jpg",
      captions: "/whats-new/ask-porter-about-a-chart/walkthrough.vtt",
      width: 1920,
      height: 1080,
      durationSeconds: 48.3,
    },
    summary: "Hover over a chart on your dashboard and select the icon that adds it to chat. The chart stays beside the conversation, so you can ask a question without copying numbers or describing what you’re looking at.",
    headings: {
      summary: "Add a chart to your conversation",
      benefits: "What you can ask Porter",
      try: "How to follow up",
      path: "Next steps"
    },
    compare: {
      without: [
        "Find the report",
        "Copy the numbers",
        "Explain what you’re looking at"
      ],
      with: [
        "Add the chart to chat",
        "Ask what changed",
        "Check the transactions"
      ]
    },
    benefits: [
      {
        title: "Compare two periods",
        body: "Ask “How did this month compare with last month?” to see the difference in dollars and as a percentage."
      },
      {
        title: "Find what drove a change",
        body: "Ask “Which categories account for most of the increase?” to see where to look first."
      },
      {
        title: "Check the details",
        body: "Ask “Which vendors and transactions make up that amount?” to check the individual charges behind a total."
      }
    ],
    examples: [
      {
        question: "Did any of those charges appear last month too?",
        path: [
          "The same conversation",
          "A comparison of charges across both months"
        ]
      }
    ],
    useCaseSlug: "ask-your-books"
  },
  {
    slug: "automation-library",
    title: "Introducing Automations in Porter",
    date: "2026-12-13",
    label: "New in Porter",
    dek: "Tell Porter AI what you want to automate, in plain English. You decide what Porter checks, when it runs and what you want back. Watch how to set it up and run it, then explore six examples.",
    video: {
      mp4: "/whats-new/automation-library/automations-launch.mp4",
      poster: "/whats-new/automation-library/automations-launch.jpg",
      captions: "/whats-new/automation-library/automations-launch.vtt",
      width: 1920,
      height: 1080,
      durationSeconds: 166,
    },
    headings: { summary: "“Can you send me this every Monday?”", benefits: "Six examples you can make your own", try: "Two ways to get started with Porter AI", path: "What to do next" },
    summary: "Ask Porter the same way you’d ask someone on your team. Include the details that matter to you, like checking deposits before putting a customer on your collections list. As long as Porter has the data, you can build your own automations from scratch. If you’d like a starting point, open the Automation Library and tell Porter AI how to change a template.",
    compare: {
      without: ["Pull the same reports every week", "Check what changed", "Send the team an update"],
      with: ["Tell Porter what to check and when", "Review the instructions and recipients", "Turn it on or select Run now to try it"],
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
      { question: "Every Monday, compare weekend sales at each store with the previous four weekends. Email me only if a store is down more than 15%. Include the dollar difference.", path: ["Open Porter AI", "Describe your custom check", "Review the setup", "Select Run now"] },
      { question: "Start with the weekly owner digest. Send it to me every Monday at 8 a.m. Put invoices more than 30 days overdue at the top, grouped by customer.", path: ["Open Weekly owner digest", "Select the sparkle", "Review your changes", "Turn it on"] },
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
