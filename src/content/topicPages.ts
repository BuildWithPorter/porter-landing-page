const ORIGIN = "https://buildwithporter.com";

export type TopicLink = { href: string; label: string };
export type TopicFaq = { q: string; a: string; more?: TopicLink };
// Reason: the /connect page links each assistant's steps by anchor (#claude, #chatgpt, ...).
export type TopicSection = { id?: string } & (
  | { kind: "prose"; title: string; paragraphs: string[] }
  | { kind: "list"; title: string; items: string[] }
  | { kind: "points"; title: string; items: { lead: string; body: string }[] }
  | { kind: "steps"; title: string; items: string[] }
  | { kind: "table"; title: string; columns: string[]; rows: string[][] }
  // Reason: comparison pages mix paragraphs and lists under one heading.
  | { kind: "blocks"; title: string; blocks: TopicBlock[] }
);
export type TopicBlock = { p: string } | { ul: string[] } | { ol: string[] } | { points: { lead: string; body: string }[] };

export type TopicPage = {
  path: string;
  label: string;
  title: string;
  description: string;
  h1: string;
  lede: string;
  intro?: string[];
  byline?: string;
  article?: { author: string; jobTitle: string; datePublished: string };
  nextStep?: string;
  campaign?: boolean;
  sections: TopicSection[];
  faqs: TopicFaq[];
  related: TopicLink[];
};

const services = { href: "/services", label: "What Porter does" };
const multiEntity = { href: "/multi-entity", label: "Multi-entity accounting" };
const booksCleanup = { href: "/books-cleanup", label: "Books cleanup" };
const saleReady = { href: "/sale-ready", label: "Sale-ready books" };
const searchFunds = { href: "/search-funds", label: "Search funds and roll-ups" };
const familyOffices = { href: "/family-offices", label: "Family offices" };
const restaurants = { href: "/restaurants", label: "Restaurants" };
const security = { href: "/security", label: "Security" };
const slack = { href: "/slack", label: "Porter for Slack" };
const guide = { href: "/guides/fractional-cfo-vs-controller-vs-bookkeeper", label: "Fractional CFO vs controller vs bookkeeper" };
const everyCompany = { href: "/use-cases/every-company", label: "Every company, one set of numbers" };
const countedOnce = { href: "/use-cases/counted-once", label: "Nothing counted twice" };
const software = { href: "/use-cases", label: "Our software" };
const whyPorter = { href: "/why-porter", label: "Why Porter" };
const textBooks = { href: "/use-cases/text-your-books", label: "Do your books by text" };
const chatgpt = { href: "/use-cases/works-where-you-work", label: "Porter, inside ChatGPT and Claude" };
const invoices = { href: "/use-cases/invoice-nobody-billed", label: "The invoice nobody sent" };
const quickbooksLive = { href: "/compare/quickbooks-live-alternative", label: "QuickBooks Live alternative" };
const switchBookkeepers = { href: "/blog/how-to-switch-bookkeepers", label: "How to switch bookkeepers" };

export const MULTI_ENTITY_PAGE: TopicPage = {
  path: "/multi-entity",
  label: "Multi-entity accounting",
  title: "Multi-Entity Accounting and Consolidation | Porter",
  description: "Porter is a finance team plus software for groups with more than one company: separate books, consolidated reports, and intercompany activity removed.",
  h1: "Multi-entity accounting and consolidation, handled",
  lede: "Porter is a finance team plus accounting software for businesses with more than one company: each entity keeps its own books, and Porter rolls them into consolidated Profit and Loss and Balance Sheet reports with activity between your companies removed. Connect QuickBooks Online to work alongside it, or move your books into Porter.",
  campaign: true,
  sections: [
    {
      kind: "list",
      title: "Who this is for",
      items: [
        "Owners and operators running several companies, LLCs or locations with separate books.",
        "Holdcos, search fund and roll-up operators, and family offices.",
        "Groups whose consolidated numbers live in a spreadsheet built by hand each month.",
      ],
    },
    {
      kind: "points",
      title: "The challenges",
      items: [
        {
          lead: "You can see each company, but not the group at a glance.",
          body: "Results get gathered from separate books before leadership sees the whole picture.",
        },
        {
          lead: "A group total does not tell you who drove the change.",
          body: "Without company detail beside the consolidated view, finding where revenue or spending moved takes extra work.",
        },
        {
          lead: "Activity between your companies clouds the picture.",
          body: "Internal sales can look like outside growth until both sides are linked and match.",
        },
        {
          lead: "Reporting gaps show up at close.",
          body: "Unmapped accounts and unmatched amounts leave group figures closer to a sum than a consolidated view.",
        },
      ],
    },
    {
      kind: "steps",
      title: "How Porter consolidates",
      items: [
        "Each company keeps its own books, in Porter or in QuickBooks Online.",
        "Our team closes each company every month.",
        "Porter rolls every company into group Profit and Loss and Balance Sheet reports as the books update.",
        "When both sides of an intercompany transaction are mapped and match, it is removed from the group report. Amounts without a match stay visible for review.",
        "Drill from the consolidated result into any member company to see where a figure came from.",
        "Porter flags when group mappings, company access or unmatched amounts limit the consolidation.",
      ],
    },
    {
      kind: "prose",
      title: "The finance team behind it",
      paragraphs: [
        "Our team handles the work across six connected areas: bookkeeping and accounting, accounts receivable, accounts payable, payroll, taxes, and financial planning and analysis.",
      ],
    },
    {
      kind: "prose",
      title: "An example",
      paragraphs: [
        "A family office with dozens of operating companies in very different industries rolled them up by hand in spreadsheets. Porter brings every company into one place, rolls them into group numbers, and takes out the business the companies do with each other. (Anonymous customer story, as published on the homepage.)",
      ],
    },
  ],
  faqs: [
    {
      q: "What is multi-entity accounting?",
      a: "Multi-entity accounting keeps separate books for each legal company in a group and combines them into consolidated reports. Transactions between the companies are removed so the group total reflects only business with outside parties.",
    },
    {
      q: "Can Porter handle more than one company?",
      a: "Yes. Keep each company's books separate and see the group together. Porter brings company results into group reports and removes matching activity between your companies.",
    },
    {
      q: "How does Porter handle intercompany transactions?",
      a: "When both sides of an intercompany transaction are mapped and the amounts match, Porter removes it from the consolidated report. Amounts that do not match stay visible so the team can review them.",
    },
    {
      q: "Do I need to leave QuickBooks Online for consolidation?",
      a: "No. Connect each QuickBooks Online company and have Porter work alongside it, or move the books into Porter and use it as your accounting system.",
    },
    {
      q: "Which consolidated reports does Porter produce?",
      a: "Consolidated Profit and Loss and Balance Sheet reports across the companies in your group, with the ability to move into each member company's reporting.",
    },
    {
      q: "Is Porter software or a service?",
      a: "Both. Porter is a finance team that does the work plus software you use to see the numbers and ask questions, in the Porter app, Slack, text, ChatGPT or Claude.",
    },
  ],
  related: [
    { href: "/compare/multi-entity-accounting", label: "Multi-entity accounting compared" },
    searchFunds,
    familyOffices,
    everyCompany,
    countedOnce,
    { href: "/use-cases/split-shared-bills", label: "Split shared bills" },
    services,
  ],
};

export const TOPIC_PAGES: TopicPage[] = [
  {
    path: "/search-funds",
    label: "Search funds, ETA and PE roll-ups",
    title: "Accounting for Search Funds, ETA and PE Roll-Ups | Porter",
    description: "Porter is a finance team plus software for search funds and roll-ups: clean books after close, every entity consolidated, and reports ready for investors and lenders.",
    h1: "Accounting and finance for search funds, ETA operators and PE roll-ups",
    lede: "Porter gives search fund, ETA and PE roll-up operators a finance team plus accounting software: we clean up the books of each company you acquire, keep every entity closed monthly, and roll them into one consolidated view with investor reports ready when you need them. You stay on QuickBooks Online or move your books into Porter.",
    sections: [
      {
        kind: "list",
        title: "Who this is for",
        items: [
          "Searchers and ETA operators who just closed on a business and inherited books of uneven quality.",
          "Roll-ups and holdcos adding companies one acquisition at a time, each with its own books.",
          "Operators who report to investors and lenders and do not have an in-house finance department yet.",
        ],
      },
      {
        kind: "prose",
        title: "What changes after you close",
        paragraphs: [
          "A new acquisition usually arrives with books kept for the previous owner and their tax return, not for an investor board. Porter catches the books up, reconciles every bank and card account, fixes categories and fills in missing months, then keeps them current with a monthly close. Our cleanup work takes less than 2 weeks from the day we have access to the books and documents.",
        ],
      },
      {
        kind: "list",
        title: "One group view across every company",
        items: [
          "Each company keeps its own books.",
          "Consolidated Profit and Loss and Balance Sheet reports across the group.",
          "Activity between your companies is removed from the consolidated report when both sides are mapped and match. Unmatched amounts stay visible for review.",
          "Move from the group result into any member company to see what drove a change.",
          "Porter shows when mappings, company access or unmatched internal amounts limit how much a report can consolidate.",
        ],
      },
      {
        kind: "prose",
        title: "Investor and lender reporting",
        paragraphs: [
          "Porter keeps investor reports ready to send and keeps the books current enough to answer diligence and lender questions. For companies funded by a credit line, Porter tracks interest by draw.",
        ],
      },
      {
        kind: "prose",
        title: "The work our team handles",
        paragraphs: [
          "Bookkeeping and accounting, accounts receivable, accounts payable, payroll, taxes, and financial planning and analysis. Start with the books and add the rest as the portfolio grows, without a hiring cycle.",
        ],
      },
      {
        kind: "prose",
        title: "How you work with Porter",
        paragraphs: [
          "Ask questions in the Porter app, in Slack, by text, or inside ChatGPT or Claude. The answer links to the chart or transaction behind it.",
        ],
      },
      {
        kind: "prose",
        title: "Getting ready to sell later",
        paragraphs: [
          "If an exit is on the horizon, Porter keeps the books tied to the bank and filed tax returns so diligence starts from numbers you can stand behind. We do not sell quality of earnings reports or certify anything. See [Sale-ready books](/sale-ready).",
        ],
      },
    ],
    faqs: [
      {
        q: "Can Porter handle the books for a business I just acquired?",
        a: "Yes. Porter catches up the books of a newly acquired company, reconciling every account and filling in missing months, then closes them every month. Cleanup takes less than 2 weeks from the day we have access to the books and documents.",
      },
      {
        q: "Can Porter consolidate several portfolio companies?",
        a: "Yes. Each company keeps its own books, and Porter rolls them into consolidated Profit and Loss and Balance Sheet reports. Activity between your companies is removed when both sides are mapped and match, and unmatched amounts stay visible for review.",
      },
      {
        q: "Does Porter prepare investor reports?",
        a: "Yes. Porter keeps investor reports current and ready to send, built on books that close every month.",
      },
      {
        q: "Do I have to leave QuickBooks Online?",
        a: "No. Connect your existing QuickBooks Online account and have Porter work alongside it, or move your books into Porter and use it as your accounting system.",
      },
      {
        q: "Is Porter a fractional CFO?",
        a: "Porter is a finance team plus software. The team covers bookkeeping, receivables, payables, payroll, taxes, and financial planning and analysis, so many operators use it in place of hiring a finance department.",
      },
    ],
    related: [
      multiEntity,
      saleReady,
      booksCleanup,
      everyCompany,
      countedOnce,
      { href: "/use-cases/investor-updates", label: "Investor updates" },
      guide,
    ],
  },
  MULTI_ENTITY_PAGE,
  {
    // Reason: copy is verbatim from Michael's approved Nov 30 draft (SEO doc 13); the
    // security paragraph is kept exactly as previously published, per handoff item 7.
    path: "/family-offices",
    label: "Family offices",
    title: "Family Office Accounting for Operating Companies | Porter",
    description: "Porter gives family offices with operating companies a finance team plus AI-powered software: books for every entity, one consolidated view and clear reporting.",
    h1: "Accounting and consolidated reporting for family offices that own operating companies",
    lede: "Porter is a managed finance team plus software for family offices that own operating businesses. Our team keeps separate books for every company and entity, closes them every month, rolls them into one consolidated Profit and Loss and Balance Sheet with activity between your companies removed, and prepares a reporting package for principals and family members, set up around what they want to see. We work alongside the family's CPA, attorneys and investment advisors rather than replacing them.",
    sections: [
      {
        kind: "list",
        title: "Who this is for",
        items: [
          "Single-family offices that hold several operating companies, often in very different industries.",
          "Family holding companies where each business has its own LLC, bank accounts and books.",
          "Offices where group numbers are rolled up by hand in spreadsheets before a family meeting or a lender call.",
          "Principals who want current numbers for each company and for the whole group without waiting for quarter end.",
        ],
      },
      {
        kind: "prose",
        title: "Where Porter fits, and where it does not",
        paragraphs: [
          "Family office work spans two different jobs. One is investment and wealth work: portfolios, partnership interests, trusts, estate planning and personal tax. The other is running the books of the operating companies the family owns. Porter does the second job. We keep each operating company's books current, consolidate them, and hand clean year-end books to the CPA who prepares the returns. Investment performance reporting, trust accounting and estate planning stay with the advisors who handle them today, and we work alongside them.",
        ],
      },
      {
        kind: "points",
        title: "The challenges family offices with operating companies run into",
        items: [
          { lead: "Every company keeps its books its own way", body: "A manufacturing business, a property company and a services firm each have different software, different charts of accounts and a different bookkeeper. Adding them together gives a number, but not one anyone trusts." },
          { lead: "The group view lives in a spreadsheet", body: "Someone exports each company's reports, pastes them into a workbook and adjusts by hand. It takes days, breaks when a company changes its accounts, and is out of date the moment it is finished." },
          { lead: "Money moving between your own companies clouds the picture", body: "Management fees, intercompany loans, shared staff and rent between family companies show up as revenue in one set of books and an expense in another. Unless both sides are matched and removed, the group looks larger than it is and the balance sheet carries amounts that only exist inside the family." },
          { lead: "Principals ask questions nobody can answer quickly", body: "\"Which company drove the drop in cash this quarter?\" should take a minute, not a week of emails between bookkeepers." },
          { lead: "Year end arrives with loose ends", body: "When the CPA receives books that do not tie between companies, the return work slows down and the questions come back to the office." },
        ],
      },
      {
        kind: "blocks",
        title: "What Porter does for a family office",
        blocks: [
          { p: "Our team handles the work across six connected areas: bookkeeping and accounting, accounts receivable, accounts payable, payroll, taxes, and financial planning and analysis. Every family office is structured differently, so when you start, the Porter team sets up the books, entity mappings and reports around your companies. For a family office with operating companies, that means:" },
          { points: [
            { lead: "Entity-level books for every company", body: "Each company keeps its own books, in Porter or in QuickBooks Online. Our team reconciles every bank and card account and closes each company every month, on the same schedule, so the group reports are built from books that agree." },
            { lead: "One consolidated view", body: "Porter rolls every company into consolidated Profit and Loss and Balance Sheet reports as the books update. You see each company and the whole group, and can drill from any group total into the company and the transactions behind it." },
            { lead: "Intercompany activity removed", body: "During setup, the Porter team maps which counterparties are your own companies and how loans and fees between them are recorded, on both the Profit and Loss and the Balance Sheet. When both sides of a transaction match, it is removed from the group report, so nothing is counted twice. Amounts without a match stay visible for review instead of disappearing into a plug." },
            { lead: "Bills, invoices and payroll across entities", body: "Our team pays bills on the schedule you approve, sends and follows up on invoices, and oversees payroll with each company's payroll provider. Approvals stay with the people you name." },
            { lead: "Reporting for principals and family members", body: "The Porter team sets up a monthly reporting package around what your principals and family members want to see. Each month it includes the consolidated view and each company's results, and the same closed books feed any package for family meetings, lenders or co-investors, so every audience sees the same numbers." },
            { lead: "Planning and analysis", body: "Budgets, forecasts and cash planning by company and for the group, so decisions about distributions, new investments or a company that needs support are made with current numbers." },
            { lead: "Year-end books for your CPA", body: "At year end, each company's books are handed to the family's CPA, reconciled and tied between companies, ready for the returns. Porter does not replace the CPA." },
          ] },
        ],
      },
      {
        kind: "blocks",
        title: "Working alongside your CPA and advisors",
        blocks: [
          { p: "Family offices already work with a CPA firm, attorneys and investment advisors. Porter is the team that keeps the operating companies' books current in between. In practice:" },
          { ul: [
            "Your CPA receives clean, reviewed books for each company, with intercompany balances that agree on both sides.",
            "Your investment advisors keep their own reporting; Porter can provide current operating company results when they need them.",
            "Questions from any advisor come to one team that knows every company, instead of to several bookkeepers.",
          ] },
        ],
      },
      {
        kind: "prose",
        title: "How principals see the numbers",
        paragraphs: [
          "Principals and office staff see current numbers in the Porter app, in Slack, by text, or inside ChatGPT and Claude. Ask \"which company drove the change in group cash last month?\" and follow the answer to the chart or transaction behind it. People on the Porter team do and approve the work; the software is how you see it and ask about it.",
        ],
      },
      {
        kind: "prose",
        title: "Privacy and security",
        paragraphs: [
          "Porter encrypts traffic in transit, relies on managed providers with platform encryption at rest, encrypts sensitive integration credentials at the application layer, and enforces company-scoped role-based access controls. Porter does not sell customer data, and its AI providers are contractually prohibited from training models on customer information.",
        ],
      },
      {
        kind: "prose",
        title: "An anonymous example",
        paragraphs: [
          "One family office had dozens of operating companies in very different industries, each with its own books, rolled up by hand in spreadsheets. Porter brings every company into one place, rolls them into group numbers, and takes out the business the companies do with each other. (Anonymous customer story.)",
        ],
      },
      {
        kind: "steps",
        title: "How getting started works",
        items: [
          "Map the structure. We write down which companies the family owns and how they roll up, so the consolidated view matches the legal one.",
          "Connect or move the books. Porter works alongside existing QuickBooks Online files, or the books move into Porter.",
          "Catch up where needed. Companies that are behind are cleaned up first; our cleanup work takes less than 2 weeks from the day we have access to the books and documents.",
          "Monthly close and group reporting. Every company closed every month, consolidated, and reported to principals.",
        ],
      },
    ],
    faqs: [
      { q: "Does Porter work with family offices?", a: "Yes. Porter works with family offices that own operating companies. Our team keeps each company's books, closes them every month, and rolls them into consolidated group reports with intercompany activity removed." },
      { q: "Does Porter handle investment or trust accounting?", a: "No. Porter focuses on the operating companies the family owns. Investment reporting, trust accounting and estate planning stay with your existing advisors, and we work alongside them." },
      { q: "How does consolidation work across very different businesses?", a: "Each company keeps its own books. The Porter team maps each company's accounts into a consistent group view during setup, then Porter rolls every company into consolidated Profit and Loss and Balance Sheet reports, and removes matched transactions between your companies." },
      { q: "What happens to loans and fees between family companies?", a: "During setup, the Porter team maps which counterparties are your own companies, on both the Profit and Loss and the Balance Sheet. When both sides match, the transaction is removed from the group report. Unmatched amounts stay visible for review." },
      { q: "Does Porter replace our CPA?", a: "No. Porter keeps the books current and hands reconciled year-end books for each company to your CPA, ready for the returns." },
      { q: "Can each principal see only certain companies?", a: "Yes. Access is company-scoped and role-based, so each person sees the companies they are permitted to see." },
      { q: "How do principals see the numbers?", a: "In the Porter app, in Slack, by text, or inside ChatGPT or Claude. You can ask a question and follow the answer to the chart or transaction behind it." },
      { q: "Is family office data kept private?", a: "Sensitive credentials are encrypted, access is company-scoped and role-based, and Porter does not sell customer data. Porter's AI providers are contractually prohibited from training on customer information." },
      { q: "Do our companies have to leave QuickBooks Online?", a: "No. Porter can work alongside each company's QuickBooks Online file, or the books can move into Porter." },
    ],
    nextStep: "Tell us about the companies the family owns and what you want handled.",
    related: [multiEntity, everyCompany, countedOnce, security, services],
  },
  {
    // Reason: copy is verbatim from Michael's approved Nov 30 draft (SEO doc 12).
    path: "/restaurants",
    label: "Restaurants",
    title: "Restaurant Bookkeeping and Accounting for Multi-Location Groups | Porter",
    description: "Porter is a finance team plus AI-powered software for restaurant groups: POS sales matched to deposits, prime cost every week, and every location in one view.",
    h1: "Bookkeeping and accounting for restaurant groups with more than one location",
    lede: "Porter is a managed finance team plus software for restaurant owners and multi-location groups. Our team matches POS sales to bank deposits and sets up your books and reports around how your restaurants run: delivery-app payouts split into sales, commissions and refunds, tips tracked as money owed to staff, and a weekly prime cost and labor report for each location and for the whole group. Each location keeps its own books, and Porter rolls them into one consolidated view.",
    sections: [
      {
        kind: "list",
        title: "Who this is for",
        items: [
          "Owners running two or more restaurants, cafes or food concepts, each with its own books or its own LLC.",
          "Operators who bought a restaurant, or are about to, and want numbers they can manage from every week instead of every quarter.",
          "Groups whose location reports are pulled together by hand in a spreadsheet before anyone can compare them.",
          "Independent restaurants that expect to open a second location and want the books set up for it now.",
        ],
      },
      {
        kind: "points",
        title: "The challenges restaurant groups run into",
        items: [
          { lead: "Sales in the POS do not match what lands in the bank", body: "A POS report shows gross sales, discounts, voids, tips, service charges and sales tax. The bank shows net card deposits a day or two later, after processing fees, plus cash deposits on their own schedule. When those two are never tied out, revenue is overstated or understated and nobody can say by how much." },
          { lead: "Delivery apps pay you a net number", body: "Delivery platforms deposit one amount that has already taken out commissions, promotions, refunds and adjustments. Booked as a single deposit, that payout hides what each channel really costs and makes delivery look more profitable than it is." },
          { lead: "Prime cost shows up a month late", body: "Food, beverage and labor are the two biggest costs in a restaurant. If they are only known after the month closes, a bad week of overtime or a supplier price increase has already cost you four weeks of margin." },
          { lead: "Every location is a little different", body: "One location codes produce to food cost, another to supplies. One records tips through payroll, another as a cash payout. Added together, the group numbers look fine until someone compares locations side by side." },
          { lead: "Transfers between your own companies inflate the group", body: "When a management company charges a location a fee, or one LLC covers another's rent, the money never leaves the group. Simply adding up the books counts it twice." },
        ],
      },
      {
        kind: "blocks",
        title: "What Porter does for a restaurant group",
        blocks: [
          { p: "Our team handles the work across six connected areas: bookkeeping and accounting, accounts receivable, accounts payable, payroll, taxes, and financial planning and analysis. Every restaurant group runs a little differently, so when you start, the Porter team sets up your books, categories and reports around your locations, POS, delivery apps and payroll. For restaurants, that means:" },
          { points: [
            { lead: "POS reconciliation", body: "We record daily sales from your POS reports, split into food and beverage sales, discounts, sales tax collected and tips, and match them to card and cash deposits. Processing fees are recorded as an expense, not netted out of sales. Differences are flagged so they get explained, not buried." },
            { lead: "Delivery-app payouts", body: "We set up your books to break each delivery payout into gross sales, platform commissions, promotions and refunds, for every app you use, so you can see what each channel actually contributes after its costs." },
            { lead: "Tips and payroll", body: "We set up tip tracking to match how your restaurants pay out tips, so card tips are recorded as money owed to staff until they are paid out, not as revenue. Our team oversees payroll with your payroll provider, records wages, employer taxes and tips to the right location, and keeps labor tied to the books." },
            { lead: "Prime cost and labor percentage every week", body: "We build a weekly report for your group, set up around your locations and cost categories. Each week it shows every location's sales, food and beverage cost, labor cost, prime cost (food plus labor) and labor as a share of sales, next to the prior weeks. You can see which location moved and why, while there is still time to adjust a schedule or an order." },
            { lead: "Bills, vendors and receipts", body: "We pay supplier and vendor bills on the schedule you approve and keep them coded the same way at every location. Missing card receipts are requested by text, so a manager can reply with a photo instead of searching a drawer at month end." },
            { lead: "Sales tax", body: "Sales tax collected is recorded as money owed to the state, by location, so the amounts are ready when returns are due." },
            { lead: "Month-end close and year-end books", body: "Our team closes each location's books every month. At year end, the books are handed to your CPA ready for the business return. Porter works alongside your CPA rather than replacing them." },
          ] },
        ],
      },
      {
        kind: "prose",
        title: "One view across every location",
        paragraphs: [
          "Each restaurant keeps its own books, whether it is a separate LLC or a location inside one company. Porter rolls them into consolidated Profit and Loss and Balance Sheet reports for the group. During setup, the Porter team maps your companies and the accounts between them, on both the Profit and Loss and the Balance Sheet. When both sides of a transaction between your own companies match, such as a management fee or a shared rent payment, it is removed from the group report so nothing is counted twice. Amounts without a match stay visible for review.",
          "From the group total you can drill into any location to see which one drove a change in sales, food cost or labor. The same chart of accounts is used at every location, so the comparison is fair.",
          "Read more about how Porter handles [multi-entity accounting](/multi-entity).",
        ],
      },
      {
        kind: "prose",
        title: "How you see the numbers",
        paragraphs: [
          "Owners and managers see current numbers in the Porter app, in Slack, by text, or inside ChatGPT and Claude. Ask \"what was labor as a share of sales at the second location last week?\" and follow the answer to the transactions behind it. People on the Porter team do and approve the work; the software is how you see it and ask about it.",
        ],
      },
      {
        kind: "steps",
        title: "How getting started works",
        items: [
          "Tell us about the group. Which POS, delivery apps and payroll provider you use, how many locations and companies there are, and what you want handled. The Porter team uses this to set up your books and reports.",
          "Connect or move your books. Porter can work alongside your existing QuickBooks Online files, or your books can move into Porter.",
          "Catch up if needed. If the books are behind, our cleanup work takes less than 2 weeks from the day we have access to your books and documents.",
          "Every week and every month after. Weekly prime cost and labor reporting, and a monthly close for each location and for the group.",
        ],
      },
      {
        kind: "prose",
        title: "An anonymous example",
        paragraphs: [
          "Porter checked one restaurant's books to the penny in two days, now chases its receipts by text, and sends a weekly profit report with a food-cost view. (Anonymous customer story.)",
        ],
      },
      {
        kind: "points",
        title: "Why restaurant groups choose Porter",
        items: [
          { lead: "A finance team, not just a tool.", body: "People on our team do the bookkeeping, payables, payroll oversight and reporting, and approve the work." },
          { lead: "Weekly, not just monthly.", body: "Prime cost and labor reporting, set up for your locations, arrives every week while you can still act on it." },
          { lead: "Built for more than one location.", body: "Separate books per location, one group view, and nothing counted twice." },
          { lead: "Works with what you have.", body: "Keep QuickBooks Online and your current POS and payroll provider." },
          { lead: "Trusted by 30+ customers.", body: "Porter is venture-capital backed and works with startups, service businesses, restaurants, search fund operators and family offices." },
        ],
      },
    ],
    faqs: [
      { q: "Does Porter work with restaurants and restaurant groups?", a: "Yes. Porter is a finance team plus software for single restaurants and multi-location groups. Our team records POS sales, matches them to deposits, handles bills and payroll oversight, and sets up weekly prime cost and labor reports for each location and the group." },
      { q: "What is prime cost, and does Porter report it?", a: "Prime cost is food and beverage cost plus labor cost, usually shown as a share of sales. The Porter team sets up a weekly report for your group that shows prime cost and labor as a share of sales for each location." },
      { q: "How does Porter reconcile POS sales to the bank?", a: "We record daily sales from your POS reports, separate sales tax, tips, discounts and fees, and match the result to card and cash deposits. Differences are flagged for review." },
      { q: "How are delivery-app payouts recorded?", a: "The Porter team sets up your books so each payout is split into gross sales, platform commissions, promotions and refunds for every app you use, so each delivery channel's real contribution is visible." },
      { q: "How does Porter handle tips?", a: "The Porter team sets up tip tracking for how you pay out tips, so card tips are recorded as money owed to staff until they are paid out, not as revenue. Our team oversees payroll with your payroll provider so wages, tips and employer taxes land in the right location." },
      { q: "Can each location keep its own books?", a: "Yes. Each location or LLC keeps its own books, and Porter rolls them into consolidated group reports with activity between your companies removed." },
      { q: "Does Porter replace my CPA?", a: "No. Porter keeps the books current and hands year-end books to your CPA, ready for the business return." },
      { q: "Does Porter work with QuickBooks Online?", a: "Yes. Porter can work alongside your QuickBooks Online files, or your books can move into Porter." },
      { q: "How fast can Porter catch up books that are behind?", a: "Our cleanup work takes less than 2 weeks from the day we have access to your books and documents." },
    ],
    nextStep: "Tell us about your restaurants and what you want handled.",
    related: [
      booksCleanup,
      multiEntity,
      textBooks,
      { href: "/use-cases/cash-before-payroll", label: "Cash before payroll" },
      services,
    ],
  },
  {
    path: "/guides/fractional-cfo-vs-controller-vs-bookkeeper",
    label: "Fractional CFO vs controller vs bookkeeper",
    title: "Fractional CFO vs Controller vs Bookkeeper: Which You Need | Porter",
    description: "What a bookkeeper, controller and fractional CFO each do, the signs you need each one, and how a finance team plus software can cover all three roles.",
    h1: "Fractional CFO vs controller vs bookkeeper: what each does and when you need which",
    lede: "A bookkeeper records transactions and keeps accounts reconciled, a controller owns the monthly close, controls and accurate reporting, and a CFO uses those numbers to plan, forecast and raise money. Most small businesses need a bookkeeper first, a controller once the close and multiple entities get complex, and CFO-level planning when decisions about cash, hiring or financing get larger.",
    sections: [
      {
        kind: "table",
        title: "At a glance",
        columns: ["Role", "Main job", "Typical outputs", "You need it when"],
        rows: [
          ["Bookkeeper", "Record and reconcile", "Categorized transactions, reconciled accounts, invoices and bills entered", "You have real transactions and no one keeping the books current"],
          ["Controller", "Close and control", "Monthly close, accruals, approval rules, accurate financial statements, consolidation", "The close slips, there are several entities, or lenders and investors rely on your numbers"],
          ["CFO (fractional or full time)", "Plan and decide", "Forecasts, budgets, cash planning, fundraising and lender support", "Big decisions on hiring, pricing, financing or acquisitions depend on the numbers"],
        ],
      },
      {
        kind: "prose",
        title: "What a bookkeeper does",
        paragraphs: [
          "Categorizes transactions, reconciles bank and card accounts, records invoices and bills, and keeps the books current. Good bookkeeping is the foundation everything else depends on.",
        ],
      },
      {
        kind: "prose",
        title: "What a controller does",
        paragraphs: [
          "Owns the monthly close, accounting policies, approval rules and the accuracy of the financial statements. In a multi-entity business, the controller usually owns consolidation and intercompany activity.",
        ],
      },
      {
        kind: "prose",
        title: "What a fractional CFO does",
        paragraphs: [
          "A fractional CFO works part time on forecasting, budgeting, cash planning and conversations with investors and lenders. The role depends on reliable books and a reliable close; a CFO working from unreconciled books is guessing.",
        ],
      },
      {
        kind: "list",
        title: "Signs you need more than a bookkeeper",
        items: [
          "You have stopped looking at the reports, or stopped trusting them.",
          "The monthly close regularly runs more than 30 days late.",
          "You run more than one company.",
          "A lender, investor or buyer is about to look at your numbers.",
        ],
      },
      {
        kind: "prose",
        title: "How Porter fits",
        paragraphs: [
          "Porter is a finance team plus software that covers work across these roles: bookkeeping and accounting, accounts receivable, accounts payable, payroll, taxes, and financial planning and analysis. Start with the books and add controls and planning as you grow, without a hiring cycle.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the difference between a bookkeeper and a controller?",
        a: "A bookkeeper records and reconciles transactions. A controller owns the monthly close, accounting controls and the accuracy of the financial statements, and reviews the bookkeeper's work.",
      },
      {
        q: "What is the difference between a controller and a CFO?",
        a: "A controller looks backward and makes sure the numbers are right. A CFO looks forward and uses those numbers to plan, forecast and finance the business.",
      },
      {
        q: "When does a small business need a fractional CFO?",
        a: "When large decisions on hiring, pricing, financing or an acquisition depend on a forecast, and the books are already current and reliable enough to support one.",
      },
      {
        q: "Can one provider cover bookkeeping, controller and CFO work?",
        a: "Yes. Some providers, including Porter, combine bookkeeping, close, payables, receivables, payroll and financial planning in one team, so you add scope as you grow instead of hiring each role.",
      },
      {
        q: "Should I hire a CFO before my books are clean?",
        a: "Usually not. Forecasts built on unreconciled books are unreliable, so most businesses get the books current first.",
      },
      {
        q: "Do I need a controller if I have multiple entities?",
        a: "Often yes. Consolidation and intercompany activity are controller-level work, whether done in house or by an outsourced team.",
      },
    ],
    related: [
      services,
      multiEntity,
      { href: "/use-cases/before-you-hire", label: "Before you hire" },
      switchBookkeepers,
      searchFunds,
    ],
  },
  {
    path: "/faq",
    label: "Common questions",
    title: "Porter FAQ: Finance Team, Bookkeeping, Multi-Entity and More | Porter",
    description: "Direct answers to common questions about Porter, a finance team plus accounting software: services, QuickBooks, multi-entity, cleanup, security and getting started.",
    h1: "Porter: common questions",
    lede: "Porter is a finance team plus accounting software that handles bookkeeping, receivables, payables, payroll, taxes and financial planning for growing businesses, including groups with more than one company. Below are direct answers to the questions buyers ask most.",
    sections: [
      {
        kind: "prose",
        title: "How to use this page",
        paragraphs: [
          "Answers are grouped below as one FAQ list so each question can be quoted on its own. Each answer links back to the page with more detail.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is Porter?",
        a: "Porter is a finance team plus the software you use to work with them. The team handles your books and day-to-day finances, and you get current numbers, clear answers and people who know your business.",
        more: whyPorter,
      },
      {
        q: "Is Porter just software?",
        a: "No. Porter is a finance team plus accounting software. The team does the work, and the software lets you see the numbers and ask questions.",
        more: software,
      },
      {
        q: "Who is Porter for?",
        a: "Founders and operators who want their finances handled. Porter works with startups, service businesses, restaurants, studios, search fund and roll-up operators, family offices, and groups with more than one company.",
        more: whyPorter,
      },
      {
        q: "What services does Porter provide?",
        a: "Bookkeeping and accounting, accounts receivable, accounts payable, payroll, taxes, and financial planning and analysis. Start with what you need and add more as you grow.",
        more: services,
      },
      {
        q: "Does Porter replace QuickBooks?",
        a: "It can. Use Porter as your accounting system, or connect your existing QuickBooks Online account and have Porter work alongside it.",
        more: software,
      },
      {
        q: "Can Porter handle more than one company?",
        a: "Yes. Each company keeps its own books, and Porter rolls them into consolidated Profit and Loss and Balance Sheet reports with matching activity between your companies removed.",
        more: multiEntity,
      },
      {
        q: "How does Porter handle intercompany transactions?",
        a: "When both sides are mapped and the amounts match, Porter removes them from the consolidated report. Unmatched amounts stay visible for review.",
        more: multiEntity,
      },
      {
        q: "How fast can Porter catch up behind books?",
        a: "Less than 2 weeks from the day we have access to your books and documents, whether you are two months behind or several years.",
        more: booksCleanup,
      },
      {
        q: "What does a books cleanup include?",
        a: "Every bank and card account reconciled, categories fixed, missing months filled in, nothing left uncategorized, and loans and equipment recorded properly. Then a monthly close keeps the books current.",
        more: booksCleanup,
      },
      {
        q: "Can Porter get my books ready for a sale?",
        a: "Yes. Porter cleans up the books, ties them to your bank statements and filed tax returns, and keeps them current through the letter of intent, diligence and closing. Porter does not sell quality of earnings reports or certify anything.",
        more: saleReady,
      },
      {
        q: "Does Porter work with search funds and PE roll-ups?",
        a: "Yes. Porter catches up the books of each acquired company, closes every entity monthly, consolidates the group, and keeps investor reports ready.",
        more: searchFunds,
      },
      {
        q: "Does Porter work with family offices?",
        a: "Yes. Porter keeps separate books for each company, rolls them into one consolidated view, and removes the business the companies do with each other.",
        more: familyOffices,
      },
      {
        q: "Does Porter work with restaurants?",
        a: "Yes. Porter records sales, sales tax and payroll, chases receipts by text, and sends a weekly profit report with a food-cost view.",
        more: restaurants,
      },
      {
        q: "Does Porter work with startups?",
        a: "Yes. Porter closes the books every month, keeps investor reports ready, and schedules revenue by contract so it lands in the month it is earned.",
        more: whyPorter,
      },
      {
        q: "Can I use Porter in ChatGPT or Claude?",
        a: "Yes. Connect Porter to ChatGPT or Claude and ask questions about your books in the chat you already use. You can also use the Porter app, Slack or text.",
        more: chatgpt,
      },
      {
        q: "Can I ask Porter questions in Slack?",
        a: "Yes. Porter for Slack lets you ask about your books where your team already works.",
        more: slack,
      },
      {
        q: "Can I do my books by text?",
        a: "Yes. Porter can ask about unclear transactions and collect receipts by text, and you can reply from your phone.",
        more: textBooks,
      },
      {
        q: "Does Porter chase unpaid invoices?",
        a: "Yes. Porter sends invoices, follows up on money you are owed, and matches each payment to its invoice.",
        more: invoices,
      },
      {
        q: "Does Porter run payroll?",
        a: "Yes. Porter runs or oversees payroll, including bonuses and commissions, and can pay teams overseas.",
        more: services,
      },
      {
        q: "How is Porter priced?",
        a: "Your plan reflects the services your business needs. Tell us what you want handled and the team will recommend a scope and price.",
        more: services,
      },
      {
        q: "How do I get started with Porter?",
        a: "Tell us about your business and what you want help with. The Porter team will recommend a plan, connect your systems, and work through the move with you.",
        more: services,
      },
      {
        q: "Is my financial data secure with Porter?",
        a: "Porter encrypts traffic in transit, relies on managed providers with platform encryption at rest, encrypts sensitive integration credentials, and enforces company-scoped role-based access. Porter does not sell customer data.",
        more: security,
      },
      {
        q: "Does Porter train AI on my data?",
        a: "No. Porter's AI providers are contractually prohibited from training models on customer information.",
        more: security,
      },
      {
        q: "Does Porter replace my accountant or CPA?",
        a: "No. Porter keeps your books current and hands your accountant books they can work from.",
        more: booksCleanup,
      },
      {
        q: "What is the difference between a bookkeeper and a controller?",
        a: "A bookkeeper records and reconciles transactions. A controller owns the monthly close, controls and the accuracy of the financial statements.",
        more: guide,
      },
      {
        q: "How do I switch bookkeepers without losing data?",
        a: "Export your general ledger and prior statements, confirm you keep access to your accounting file, and have the next provider catch up any months that are behind before the monthly close starts.",
        more: switchBookkeepers,
      },
    ],
    related: [services, multiEntity, booksCleanup, saleReady, searchFunds, familyOffices, restaurants, quickbooksLive, security, slack],
  },
  {
    path: "/connect",
    label: "Use Porter inside ChatGPT, Claude and more",
    title: "Connect Porter to ChatGPT, Claude, Grok, Perplexity and Gemini | Porter",
    description: "Step-by-step instructions to add Porter as a custom connector in ChatGPT, Claude, Grok, Perplexity, Gemini, Claude Code, Codex and Cursor, then ask about your books.",
    h1: "Use Porter inside ChatGPT, Claude, Grok, Perplexity and Gemini",
    lede: "Porter is accounting software plus a finance team. Add Porter as a custom connector in the assistant you already use, sign in with your Porter account, and ask questions about your company's books, invoices, bills and reports. Every assistant uses the same connector URL: https://mcp.buildwithporter.com/",
    sections: [
      {
        kind: "prose",
        title: "Pick your assistant",
        paragraphs: [
          "[ChatGPT](#chatgpt), [Claude](#claude), [Grok](#grok), [Perplexity](#perplexity), [Gemini](#gemini), and [Claude Code, Codex and Cursor](#developer-tools).",
        ],
      },
      {
        kind: "list",
        title: "Questions you can ask",
        items: [
          "Which invoices are overdue?",
          "What was net income last quarter?",
          "Match last month's Stripe payouts to bank deposits.",
          "Which bills are due in the next two weeks?",
          "Show revenue by month for this year, with the transactions behind any big change.",
        ],
      },
      {
        id: "claude",
        kind: "steps",
        title: "Claude (claude.ai and Claude Desktop)",
        items: [
          "Open Customize, then Connectors.",
          "Choose Add custom connector.",
          "Name it Porter and paste the URL https://mcp.buildwithporter.com/",
          "Select Connect and sign in with your Porter account.",
          "In a new chat, turn on the Porter connector and ask a question.",
        ],
      },
      {
        id: "chatgpt",
        kind: "steps",
        title: "ChatGPT",
        items: [
          "Today ChatGPT requires developer mode for custom connectors. Turn it on in Settings, under the advanced options for Apps (labelled Plugins or Connectors on some plans).",
          "In Settings, open Apps and choose to add or create a new app (a custom server).",
          "Name it Porter, paste the URL https://mcp.buildwithporter.com/ and choose OAuth for authentication.",
          "Sign in with your Porter account when ChatGPT asks.",
          "In a new chat, add Porter from the tools menu and ask a question.",
          "A listing in the ChatGPT app directory is coming, which will remove the developer mode step.",
        ],
      },
      {
        id: "grok",
        kind: "steps",
        title: "Grok",
        items: [
          "Go to grok.com/connectors.",
          "Choose New Connector, then Custom.",
          "Paste the URL https://mcp.buildwithporter.com/ and save.",
          "Sign in with your Porter account when asked.",
        ],
      },
      {
        id: "perplexity",
        kind: "steps",
        title: "Perplexity",
        items: [
          "Custom connectors are available on Perplexity Pro, Max and Enterprise plans.",
          "Open Settings, then Connectors.",
          "Choose + Custom connector, then Remote.",
          "Paste the URL https://mcp.buildwithporter.com/ and sign in with your Porter account.",
        ],
      },
      {
        id: "gemini",
        kind: "steps",
        title: "Gemini",
        items: [
          "Custom apps are in preview for personal Google accounts in the United States.",
          "Open Settings, then Connected Apps.",
          "Under Custom apps, choose Add a custom app.",
          "Paste the URL https://mcp.buildwithporter.com/ and sign in with your Porter account.",
        ],
      },
      {
        id: "developer-tools",
        kind: "list",
        title: "Claude Code, Codex and Cursor",
        items: [
          "Claude Code: run claude mcp add --transport http porter https://mcp.buildwithporter.com/ and then run /mcp to sign in.",
          "Codex: run codex mcp add porter --url https://mcp.buildwithporter.com/ and then codex mcp login porter to sign in.",
          "Cursor: add a server named porter with the url https://mcp.buildwithporter.com/ to the mcpServers section of .cursor/mcp.json, then sign in from Cursor's settings.",
        ],
      },
      {
        kind: "list",
        title: "What Porter can and cannot do from an assistant",
        items: [
          "Can: answer questions about your books, invoices, bills, customers, vendors and reports, and link each answer to the records behind it.",
          "Can: draft and record bookkeeping work your Porter role allows, such as categorizing transactions or preparing an invoice.",
          "Cannot: move money. Porter never sends payments, transfers funds or pays bills from a chat.",
          "Cannot: see a company your Porter account has not been given access to.",
        ],
      },
      {
        kind: "prose",
        title: "Security",
        paragraphs: [
          "You sign in with your own Porter account through OAuth, so the assistant never sees your password. Access is scoped per company and follows your role in Porter, and you can disconnect the connector at any time from the assistant's settings. See [Security](/security) for how Porter protects your data.",
        ],
      },
      {
        kind: "prose",
        title: "Names may vary slightly",
        paragraphs: [
          "These steps follow each product's own documentation. Menu names change as those products update, so a label may read slightly differently in your account. If you get stuck, email support@buildwithporter.com.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the Porter connector URL?",
        a: "https://mcp.buildwithporter.com/ is the same URL for ChatGPT, Claude, Grok, Perplexity, Gemini, Claude Code, Codex and Cursor.",
      },
      {
        q: "Do I need a Porter account to connect?",
        a: "Yes. The connector signs in with your Porter account and only shows companies that account can access.",
      },
      {
        q: "Can Porter move money from ChatGPT or Claude?",
        a: "No. Porter never sends payments or transfers funds from an assistant.",
      },
      {
        q: "Why does ChatGPT ask for developer mode?",
        a: "ChatGPT currently requires developer mode to add a custom connector that is not yet listed in its app directory. A directory listing for Porter is coming.",
      },
      {
        q: "Is this the same Porter as Porter Airlines or a logistics or construction company?",
        a: "No. Porter at buildwithporter.com is accounting software plus a finance team for businesses, and is not affiliated with Porter Airlines, Porter logistics or construction software of the same name.",
      },
    ],
    related: [
      chatgpt,
      software,
      security,
      { href: "/developers", label: "Developers" },
      { href: "/support", label: "Support" },
    ],
  },
];

function absoluteLinks(text: string) {
  return text.replace(/\]\((\/[^)]+)\)/g, `](${ORIGIN}$1)`);
}

export function topicMarkdownBody(page: TopicPage): string[] {
  const lines: string[] = [page.lede, ""];
  for (const paragraph of page.intro ?? []) lines.push(paragraph, "");
  for (const section of page.sections) {
    lines.push(`## ${section.title}`, "");
    if (section.kind === "prose") {
      for (const paragraph of section.paragraphs) lines.push(absoluteLinks(paragraph), "");
    } else if (section.kind === "list") {
      for (const item of section.items) lines.push(`- ${item}`);
      lines.push("");
    } else if (section.kind === "points") {
      for (const item of section.items) lines.push(`- **${item.lead}** ${item.body}`);
      lines.push("");
    } else if (section.kind === "steps") {
      section.items.forEach((item, index) => lines.push(`${index + 1}. ${item}`));
      lines.push("");
    } else if (section.kind === "blocks") {
      for (const block of section.blocks) {
        if ("p" in block) lines.push(absoluteLinks(block.p), "");
        else if ("ul" in block) lines.push(...block.ul.map((item) => `- ${item}`), "");
        else if ("points" in block) lines.push(...block.points.map((item) => `- **${item.lead}** ${item.body}`), "");
        else lines.push(...block.ol.map((item, index) => `${index + 1}. ${item}`), "");
      }
    } else {
      lines.push(`| ${section.columns.join(" | ")} |`);
      lines.push(`| ${section.columns.map(() => "---").join(" | ")} |`);
      for (const row of section.rows) lines.push(`| ${row.join(" | ")} |`);
      lines.push("");
    }
  }
  lines.push("## Common questions", "");
  for (const faq of page.faqs) {
    lines.push(`### ${faq.q}`, "", faq.a, "");
    if (faq.more) lines.push(`[${faq.more.label}](${ORIGIN}${faq.more.href})`, "");
  }
  lines.push("## Related", "");
  for (const item of page.related) lines.push(`- [${item.label}](${ORIGIN}${item.href})`);
  lines.push("", `${page.nextStep ?? "Tell us about your business and what you want handled."} The Porter team will recommend a plan and a scope.`);
  return lines;
}
