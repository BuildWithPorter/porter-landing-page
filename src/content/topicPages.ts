const ORIGIN = "https://buildwithporter.com";

// Reason: the guide's Article JSON-LD needs its production publish date. Set this to the
// production publish day (ISO) when the page ships.
export const GUIDE_PUBLISH_DATE = "2026-12-07";

export type TopicLink = { href: string; label: string };
export type TopicFaq = { q: string; a: string; more?: TopicLink };
// Reason: the /connect page links each assistant's steps by anchor (#claude, #chatgpt, ...).
export type TopicSection = { id?: string } & (
  | { kind: "prose"; title: string; paragraphs: string[] }
  | { kind: "list"; title: string; items: string[] }
  | { kind: "points"; title: string; items: { lead: string; body: string }[] }
  | { kind: "steps"; title: string; items: string[] }
  | { kind: "table"; title: string; columns: string[]; rows: string[][] }
  | { kind: "blocks"; title: string; blocks: TopicBlock[] }
);
// Reason: long-form pages mix paragraphs, subheadings and lists inside one section.
export type TopicBlock = { p: string } | { h3: string } | { ul: string[] } | { ol: string[] };

export type TopicPage = {
  path: string;
  label: string;
  title: string;
  description: string;
  h1: string;
  lede: string;
  /** Paragraphs shown after the lede in the hero. */
  intro?: string[];
  /** Shows the shared Talk to Porter button in the hero. */
  heroCta?: boolean;
  /** Overrides the closing "Next step" copy. */
  nextStep?: { title: string; body: string };
  /** Guides: author byline and Article JSON-LD. */
  article?: { author: string; jobTitle: string; datePublished: string };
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
const switchBookkeepers = { href: "/blog/how-to-switch-bookkeepers", label: "How to switch bookkeepers" };
const quickbooksLive = { href: "/compare/quickbooks-live-alternative", label: "QuickBooks Live alternative" };
const multiEntityCompared = { href: "/compare/multi-entity-accounting", label: "Multi-entity accounting compared" };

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
    searchFunds,
    familyOffices,
    everyCompany,
    countedOnce,
    { href: "/use-cases/split-shared-bills", label: "Split shared bills" },
    multiEntityCompared,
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
    path: "/family-offices",
    label: "Family offices",
    title: "Family Office Accounting for Operating Companies | Porter",
    description: "Porter gives family offices with operating companies a finance team plus AI-powered software: books for every entity, one consolidated view and clear reporting.",
    h1: "Accounting and consolidated reporting for family offices that own operating companies",
    lede: "Porter is a managed finance team plus software for family offices that own operating businesses. Our team keeps separate books for every company and entity, closes them every month, rolls them into one consolidated Profit and Loss and Balance Sheet with activity between your companies removed, and prepares a reporting package for principals and family members, set up around what they want to see. We work alongside the family's CPA, attorneys and investment advisors rather than replacing them.",
    heroCta: true,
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
          {
            lead: "Every company keeps its books its own way",
            body: "A manufacturing business, a property company and a services firm each have different software, different charts of accounts and a different bookkeeper. Adding them together gives a number, but not one anyone trusts.",
          },
          {
            lead: "The group view lives in a spreadsheet",
            body: "Someone exports each company's reports, pastes them into a workbook and adjusts by hand. It takes days, breaks when a company changes its accounts, and is out of date the moment it is finished.",
          },
          {
            lead: "Money moving between your own companies clouds the picture",
            body: "Management fees, intercompany loans, shared staff and rent between family companies show up as revenue in one set of books and an expense in another. Unless both sides are matched and removed, the group looks larger than it is and the balance sheet carries amounts that only exist inside the family.",
          },
          {
            lead: "Principals ask questions nobody can answer quickly",
            body: "\"Which company drove the drop in cash this quarter?\" should take a minute, not a week of emails between bookkeepers.",
          },
          {
            lead: "Year end arrives with loose ends",
            body: "When the CPA receives books that do not tie between companies, the return work slows down and the questions come back to the office.",
          },
        ],
      },
      {
        kind: "blocks",
        title: "What Porter does for a family office",
        blocks: [
          {
            p: "Our team handles the work across six connected areas: bookkeeping and accounting, accounts receivable, accounts payable, payroll, taxes, and financial planning and analysis. Every family office is structured differently, so when you start, the Porter team sets up the books, entity mappings and reports around your companies. For a family office with operating companies, that means:",
          },
          {
            h3: "Entity-level books for every company",
          },
          {
            p: "Each company keeps its own books, in Porter or in QuickBooks Online. Our team reconciles every bank and card account and closes each company every month, on the same schedule, so the group reports are built from books that agree.",
          },
          {
            h3: "One consolidated view",
          },
          {
            p: "Porter rolls every company into consolidated Profit and Loss and Balance Sheet reports as the books update. You see each company and the whole group, and can drill from any group total into the company and the transactions behind it.",
          },
          {
            h3: "Intercompany activity removed",
          },
          {
            p: "During setup, the Porter team maps which counterparties are your own companies and how loans and fees between them are recorded, on both the Profit and Loss and the Balance Sheet. When both sides of a transaction match, it is removed from the group report, so nothing is counted twice. Amounts without a match stay visible for review instead of disappearing into a plug.",
          },
          {
            h3: "Bills, invoices and payroll across entities",
          },
          {
            p: "Our team pays bills on the schedule you approve, sends and follows up on invoices, and oversees payroll with each company's payroll provider. Approvals stay with the people you name.",
          },
          {
            h3: "Reporting for principals and family members",
          },
          {
            p: "The Porter team sets up a monthly reporting package around what your principals and family members want to see. Each month it includes the consolidated view and each company's results, and the same closed books feed any package for family meetings, lenders or co-investors, so every audience sees the same numbers.",
          },
          {
            h3: "Planning and analysis",
          },
          {
            p: "Budgets, forecasts and cash planning by company and for the group, so decisions about distributions, new investments or a company that needs support are made with current numbers.",
          },
          {
            h3: "Year-end books for your CPA",
          },
          {
            p: "At year end, each company's books are handed to the family's CPA, reconciled and tied between companies, ready for the returns. Porter does not replace the CPA.",
          },
        ],
      },
      {
        kind: "blocks",
        title: "Working alongside your CPA and advisors",
        blocks: [
          {
            p: "Family offices already work with a CPA firm, attorneys and investment advisors. Porter is the team that keeps the operating companies' books current in between. In practice:",
          },
          {
            ul: [
              "Your CPA receives clean, reviewed books for each company, with intercompany balances that agree on both sides.",
              "Your investment advisors keep their own reporting; Porter can provide current operating company results when they need them.",
              "Questions from any advisor come to one team that knows every company, instead of to several bookkeepers.",
            ],
          },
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
          "Porter encrypts traffic in transit, relies on managed providers with platform encryption at rest, encrypts sensitive integration credentials at the application layer, and enforces company-scoped role-based access controls. Porter does not sell customer data, and its AI providers are contractually prohibited from training models on customer information. See [Security](/security).",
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
          "**Map the structure.** We write down which companies the family owns and how they roll up, so the consolidated view matches the legal one.",
          "**Connect or move the books.** Porter works alongside existing QuickBooks Online files, or the books move into Porter.",
          "**Catch up where needed.** Companies that are behind are cleaned up first; our cleanup work takes less than 2 weeks from the day we have access to the books and documents.",
          "**Monthly close and group reporting.** Every company closed every month, consolidated, and reported to principals.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does Porter work with family offices?",
        a: "Yes. Porter works with family offices that own operating companies. Our team keeps each company's books, closes them every month, and rolls them into consolidated group reports with intercompany activity removed.",
      },
      {
        q: "Does Porter handle investment or trust accounting?",
        a: "No. Porter focuses on the operating companies the family owns. Investment reporting, trust accounting and estate planning stay with your existing advisors, and we work alongside them.",
      },
      {
        q: "How does consolidation work across very different businesses?",
        a: "Each company keeps its own books. The Porter team maps each company's accounts into a consistent group view during setup, then Porter rolls every company into consolidated Profit and Loss and Balance Sheet reports, and removes matched transactions between your companies.",
      },
      {
        q: "What happens to loans and fees between family companies?",
        a: "During setup, the Porter team maps which counterparties are your own companies, on both the Profit and Loss and the Balance Sheet. When both sides match, the transaction is removed from the group report. Unmatched amounts stay visible for review.",
      },
      {
        q: "Does Porter replace our CPA?",
        a: "No. Porter keeps the books current and hands reconciled year-end books for each company to your CPA, ready for the returns.",
      },
      {
        q: "Can each principal see only certain companies?",
        a: "Yes. Access is company-scoped and role-based, so each person sees the companies they are permitted to see.",
      },
      {
        q: "How do principals see the numbers?",
        a: "In the Porter app, in Slack, by text, or inside ChatGPT or Claude. You can ask a question and follow the answer to the chart or transaction behind it.",
      },
      {
        q: "Is family office data kept private?",
        a: "Sensitive credentials are encrypted, access is company-scoped and role-based, and Porter does not sell customer data. Porter's AI providers are contractually prohibited from training on customer information.",
      },
      {
        q: "Do our companies have to leave QuickBooks Online?",
        a: "No. Porter can work alongside each company's QuickBooks Online file, or the books can move into Porter.",
      },
    ],
    related: [multiEntity, searchFunds, everyCompany, countedOnce, security],
    nextStep: {
      title: "Tell us about the companies the family owns and what you want handled.",
      body: "The Porter team will recommend a plan and a scope.",
    },
  },
  {
    path: "/restaurants",
    label: "Restaurants",
    title: "Restaurant Bookkeeping and Accounting for Multi-Location Groups | Porter",
    description: "Porter is a finance team plus AI-powered software for restaurant groups: POS sales matched to deposits, prime cost every week, and every location in one view.",
    h1: "Bookkeeping and accounting for restaurant groups with more than one location",
    lede: "Porter is a managed finance team plus software for restaurant owners and multi-location groups. Our team matches POS sales to bank deposits and sets up your books and reports around how your restaurants run: delivery-app payouts split into sales, commissions and refunds, tips tracked as money owed to staff, and a weekly prime cost and labor report for each location and for the whole group. Each location keeps its own books, and Porter rolls them into one consolidated view.",
    heroCta: true,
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
          {
            lead: "Sales in the POS do not match what lands in the bank",
            body: "A POS report shows gross sales, discounts, voids, tips, service charges and sales tax. The bank shows net card deposits a day or two later, after processing fees, plus cash deposits on their own schedule. When those two are never tied out, revenue is overstated or understated and nobody can say by how much.",
          },
          {
            lead: "Delivery apps pay you a net number",
            body: "Delivery platforms deposit one amount that has already taken out commissions, promotions, refunds and adjustments. Booked as a single deposit, that payout hides what each channel really costs and makes delivery look more profitable than it is.",
          },
          {
            lead: "Prime cost shows up a month late",
            body: "Food, beverage and labor are the two biggest costs in a restaurant. If they are only known after the month closes, a bad week of overtime or a supplier price increase has already cost you four weeks of margin.",
          },
          {
            lead: "Every location is a little different",
            body: "One location codes produce to food cost, another to supplies. One records tips through payroll, another as a cash payout. Added together, the group numbers look fine until someone compares locations side by side.",
          },
          {
            lead: "Transfers between your own companies inflate the group",
            body: "When a management company charges a location a fee, or one LLC covers another's rent, the money never leaves the group. Simply adding up the books counts it twice.",
          },
        ],
      },
      {
        kind: "blocks",
        title: "What Porter does for a restaurant group",
        blocks: [
          {
            p: "Our team handles the work across six connected areas: bookkeeping and accounting, accounts receivable, accounts payable, payroll, taxes, and financial planning and analysis. Every restaurant group runs a little differently, so when you start, the Porter team sets up your books, categories and reports around your locations, POS, delivery apps and payroll. For restaurants, that means:",
          },
          {
            h3: "POS reconciliation",
          },
          {
            p: "We record daily sales from your POS reports, split into food and beverage sales, discounts, sales tax collected and tips, and match them to card and cash deposits. Processing fees are recorded as an expense, not netted out of sales. Differences are flagged so they get explained, not buried.",
          },
          {
            h3: "Delivery-app payouts",
          },
          {
            p: "We set up your books to break each delivery payout into gross sales, platform commissions, promotions and refunds, for every app you use, so you can see what each channel actually contributes after its costs.",
          },
          {
            h3: "Tips and payroll",
          },
          {
            p: "We set up tip tracking to match how your restaurants pay out tips, so card tips are recorded as money owed to staff until they are paid out, not as revenue. Our team oversees payroll with your payroll provider, records wages, employer taxes and tips to the right location, and keeps labor tied to the books.",
          },
          {
            h3: "Prime cost and labor percentage every week",
          },
          {
            p: "We build a weekly report for your group, set up around your locations and cost categories. Each week it shows every location's sales, food and beverage cost, labor cost, prime cost (food plus labor) and labor as a share of sales, next to the prior weeks. You can see which location moved and why, while there is still time to adjust a schedule or an order.",
          },
          {
            h3: "Bills, vendors and receipts",
          },
          {
            p: "We pay supplier and vendor bills on the schedule you approve and keep them coded the same way at every location. Missing card receipts are requested by text, so a manager can reply with a photo instead of searching a drawer at month end.",
          },
          {
            h3: "Sales tax",
          },
          {
            p: "Sales tax collected is recorded as money owed to the state, by location, so the amounts are ready when returns are due.",
          },
          {
            h3: "Month-end close and year-end books",
          },
          {
            p: "Our team closes each location's books every month. At year end, the books are handed to your CPA ready for the business return. Porter works alongside your CPA rather than replacing them.",
          },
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
          "**Tell us about the group.** Which POS, delivery apps and payroll provider you use, how many locations and companies there are, and what you want handled. The Porter team uses this to set up your books and reports.",
          "**Connect or move your books.** Porter can work alongside your existing QuickBooks Online files, or your books can move into Porter.",
          "**Catch up if needed.** If the books are behind, our cleanup work takes less than 2 weeks from the day we have access to your books and documents.",
          "**Every week and every month after.** Weekly prime cost and labor reporting, and a monthly close for each location and for the group.",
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
          {
            lead: "A finance team, not just a tool.",
            body: "People on our team do the bookkeeping, payables, payroll oversight and reporting, and approve the work.",
          },
          {
            lead: "Weekly, not just monthly.",
            body: "Prime cost and labor reporting, set up for your locations, arrives every week while you can still act on it.",
          },
          {
            lead: "Built for more than one location.",
            body: "Separate books per location, one group view, and nothing counted twice.",
          },
          {
            lead: "Works with what you have.",
            body: "Keep QuickBooks Online and your current POS and payroll provider.",
          },
          {
            lead: "Trusted by 30+ customers.",
            body: "Porter is venture-capital backed and works with startups, service businesses, restaurants, search fund operators and family offices.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Does Porter work with restaurants and restaurant groups?",
        a: "Yes. Porter is a finance team plus software for single restaurants and multi-location groups. Our team records POS sales, matches them to deposits, handles bills and payroll oversight, and sets up weekly prime cost and labor reports for each location and the group.",
      },
      {
        q: "What is prime cost, and does Porter report it?",
        a: "Prime cost is food and beverage cost plus labor cost, usually shown as a share of sales. The Porter team sets up a weekly report for your group that shows prime cost and labor as a share of sales for each location.",
      },
      {
        q: "How does Porter reconcile POS sales to the bank?",
        a: "We record daily sales from your POS reports, separate sales tax, tips, discounts and fees, and match the result to card and cash deposits. Differences are flagged for review.",
      },
      {
        q: "How are delivery-app payouts recorded?",
        a: "The Porter team sets up your books so each payout is split into gross sales, platform commissions, promotions and refunds for every app you use, so each delivery channel's real contribution is visible.",
      },
      {
        q: "How does Porter handle tips?",
        a: "The Porter team sets up tip tracking for how you pay out tips, so card tips are recorded as money owed to staff until they are paid out, not as revenue. Our team oversees payroll with your payroll provider so wages, tips and employer taxes land in the right location.",
      },
      {
        q: "Can each location keep its own books?",
        a: "Yes. Each location or LLC keeps its own books, and Porter rolls them into consolidated group reports with activity between your companies removed.",
      },
      {
        q: "Does Porter replace my CPA?",
        a: "No. Porter keeps the books current and hands year-end books to your CPA, ready for the business return.",
      },
      {
        q: "Does Porter work with QuickBooks Online?",
        a: "Yes. Porter can work alongside your QuickBooks Online files, or your books can move into Porter.",
      },
      {
        q: "How fast can Porter catch up books that are behind?",
        a: "Our cleanup work takes less than 2 weeks from the day we have access to your books and documents.",
      },
    ],
    related: [
      multiEntity,
      booksCleanup,
      textBooks,
      { href: "/use-cases/cash-before-payroll", label: "Cash before payroll" },
      services,
    ],
    nextStep: {
      title: "Tell us about your restaurants and what you want handled.",
      body: "The Porter team will recommend a plan and a scope.",
    },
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
    path: "/guides/ai-bookkeeping-firms",
    label: "AI bookkeeping firms guide",
    title: "AI Bookkeeping Firms: How They Work and How to Choose | Porter",
    description: "What an AI bookkeeping firm is, the four kinds of providers, what AI does and what people still approve, and the questions to ask before you choose one.",
    h1: "AI bookkeeping firms: what they are, how they differ, and how to choose one",
    lede: "An AI bookkeeping firm is a provider that uses AI to do part of the routine bookkeeping work, such as categorizing transactions, matching them to bank records and drafting reports, while people review the books, handle the judgment calls and answer for the result. The providers that use the label fall into four broad groups: AI accounting software you run yourself, software-led services with bookkeepers behind them, traditional firms that have added AI tools, and finance teams plus software that cover more than the books. The right one depends on how much of the work you want off your plate, how complex your business is, and who you want accountable when a number is wrong.",
    article: { author: "Michael Fajardo", jobTitle: "CEO", datePublished: GUIDE_PUBLISH_DATE },
    sections: [
      {
        kind: "blocks",
        title: "What does \"AI bookkeeping\" actually mean?",
        blocks: [
          {
            p: "Bookkeeping is the record of every dollar that comes into and leaves a business: categorizing each transaction, reconciling bank and card accounts, recording bills and invoices, and closing the books each month so the reports are right.",
          },
          {
            p: "AI is now good at the repetitive parts of that work:",
          },
          {
            ul: [
              "**Categorizing transactions** based on the vendor, the amount, past patterns and the memo.",
              "**Matching** bank and card activity to bills, invoices and receipts.",
              "**Reading documents** such as receipts and invoices and pulling out the date, amount and vendor.",
              "**Flagging anomalies**, like a duplicate payment or a charge that does not fit the pattern.",
              "**Answering questions** about the books in plain language, such as \"what did we spend on software last quarter?\"",
            ],
          },
          {
            p: "AI is not good at deciding, on its own, what an unusual transaction means for your business, how a loan or an owner contribution should be recorded, or whether a year-end number is ready for your CPA. Those calls need a person who knows the business and the accounting rules. That is why most providers that call themselves AI bookkeeping firms still put people in the loop. The difference between them is how much of the work the people do, and how much is left to you.",
          },
        ],
      },
      {
        kind: "blocks",
        title: "The four kinds of AI bookkeeping providers",
        blocks: [
          {
            h3: "1. AI accounting software you run yourself",
          },
          {
            p: "These are accounting platforms with AI built into the ledger. The software categorizes transactions, reconciles accounts and builds reports, and you or someone on your team reviews and fixes what it gets wrong. Some offer optional help from an accountant.",
          },
          {
            p: "**Fits best when** you are comfortable reviewing your own books, your business is simple, and you want the lowest ongoing cost and full control.",
          },
          {
            p: "**Ask about** what happens when the AI is unsure, who reviews the month-end close, and whether a person is available when you need one.",
          },
          {
            h3: "2. Software-led bookkeeping services",
          },
          {
            p: "These providers pair their own software, or a platform such as QuickBooks Online, with a bookkeeper or a team of bookkeepers. AI does the first pass on categorization and reconciliation, and bookkeepers review, close the month and send reports. Scope is usually the books themselves: categorization, reconciliation and monthly financial statements, sometimes with tax preparation or CFO help as add-ons.",
          },
          {
            p: "**Fits best when** you want your books done for you each month and your needs are mostly bookkeeping.",
          },
          {
            p: "**Ask about** whether you have a named bookkeeper, how fast they respond, what is included versus extra, and whether they work in your existing accounting file.",
          },
          {
            h3: "3. Traditional accounting firms that use AI tools",
          },
          {
            p: "Many CPA and bookkeeping firms now use AI tools internally to speed up categorization, document handling and review. The client relationship works the way it always has: an accountant or bookkeeper you know, often with tax preparation and advisory work in the same firm.",
          },
          {
            p: "**Fits best when** you want a local or long-standing relationship and in-house tax work.",
          },
          {
            p: "**Ask about** how often the books are updated, how you see current numbers between meetings, and which tasks are done by AI versus staff.",
          },
          {
            h3: "4. Finance teams plus software",
          },
          {
            p: "A fourth group goes beyond the books. A dedicated team handles bookkeeping and accounting along with the work around it, such as sending invoices and following up on payments, paying bills, overseeing payroll, preparing year-end books for your CPA, and planning and forecasting. Software with AI built in lets you see current numbers and ask questions, and the team does and approves the work.",
          },
          {
            p: "**Fits best when** you want finance handled, not just recorded, or when your business has more than one company, more than one location, or a lender or investor who wants regular reporting.",
          },
          {
            p: "**Ask about** exactly which tasks the team owns, who approves payments, and how the software and the people fit together.",
          },
        ],
      },
      {
        kind: "blocks",
        title: "How to choose between them",
        blocks: [
          {
            p: "Start with three questions:",
          },
          {
            ol: [
              "**How much of the work do you want to stop doing?** If you only want the books categorized and reconciled, a software tool or a bookkeeping service may be enough. If you also want invoices sent, bills paid and payroll overseen, look at providers that cover those areas.",
              "**How complex is your business?** Several companies or locations, intercompany transactions, inventory, accrual accounting or investor reporting all need more judgment than a simple single-entity business.",
              "**Who is accountable when something is wrong?** With software you run yourself, you are. With a service, ask who reviews the books before they reach you and how errors are handled.",
            ],
          },
        ],
      },
      {
        kind: "list",
        title: "Questions to ask any AI bookkeeping firm",
        items: [
          "Which parts of the work does AI do, and which does a person review or approve?",
          "Will I have a named person or team who knows my business?",
          "Do you work in my existing accounting file, such as QuickBooks Online, or move my books to your platform? What happens to my data if I leave?",
          "How often are the books updated: daily, weekly or monthly?",
          "What does the month-end close include, and when do I get reports?",
          "Do you send invoices, pay bills or oversee payroll, or only record them?",
          "Can you handle more than one company and produce consolidated reports?",
          "How do you work with my CPA at year end?",
          "How is my data secured, and is it used to train AI models?",
          "How quickly can you catch up books that are behind?",
        ],
      },
      {
        kind: "prose",
        title: "What AI changes for business owners",
        paragraphs: [
          "The biggest change is not cheaper data entry. It is speed and access. When the routine work runs continuously, books can be current every week instead of weeks after the month ends, and owners can ask a question in plain language instead of waiting for a report. The risk is the same as with any tool: if nobody reviews the output, mistakes compound quietly. The providers worth trusting are clear about where people review the work.",
        ],
      },
      {
        kind: "prose",
        title: "Where Porter fits",
        paragraphs: [
          "Porter (buildwithporter.com) is a finance team plus modern accounting software that uses AI. It is a managed finance service, not a tool you run yourself. Our team handles the work across six connected areas: bookkeeping and accounting, accounts receivable, accounts payable, payroll, taxes, and financial planning and analysis. In practice that means the team keeps the books current and closes them each month, sends invoices and follows up on payments, pays bills on the schedule you approve, oversees payroll, and hands year-end books to your CPA.",
          "AI does the first pass on routine work and lets owners see current numbers and ask questions in the Porter app, in Slack, by text, or inside ChatGPT and Claude. People on the Porter team do and approve the work. Porter can work alongside an existing QuickBooks Online account or be the accounting system, and it handles groups with more than one company, with consolidated reports and activity between companies removed.",
          "Porter works with startups, service businesses, restaurants, search fund and roll-up operators, and family offices. It has 30+ customers and is venture-capital backed.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is an AI bookkeeping firm?",
        a: "A provider that uses AI for routine bookkeeping work, such as categorizing and matching transactions and drafting reports, while people review the books and handle judgment calls.",
      },
      {
        q: "Is AI bookkeeping accurate?",
        a: "AI is accurate on repetitive, well-patterned transactions and less reliable on unusual ones. Accuracy depends on whether a person reviews the books before they are closed and reported.",
      },
      {
        q: "Will AI replace my bookkeeper or accountant?",
        a: "AI replaces much of the data entry, not the judgment. Most AI bookkeeping firms still use bookkeepers or accountants to review the work, and your CPA still prepares your tax returns.",
      },
      {
        q: "What is the difference between AI accounting software and an AI bookkeeping service?",
        a: "With software, you or your team review and correct the books. With a service, a provider's bookkeepers or finance team do that work for you.",
      },
      {
        q: "Do AI bookkeeping firms work with QuickBooks Online?",
        a: "Many do. Some work inside your existing QuickBooks Online file, and others move your books to their own platform. Ask what happens to your data if you leave.",
      },
      {
        q: "Can an AI bookkeeping firm handle more than one company?",
        a: "Some can. Look for separate books per company, consolidated reports, and removal of transactions between your own companies.",
      },
      {
        q: "Is Porter an AI bookkeeping firm?",
        a: "Porter is a finance team plus software that uses AI. The team handles bookkeeping and accounting, accounts receivable, accounts payable, payroll, taxes, and financial planning and analysis, and people on the team do and approve the work.",
      },
      {
        q: "How do I choose an AI bookkeeping firm?",
        a: "Decide how much work you want off your plate, how complex your business is, and who should be accountable for the numbers. Then ask each provider which work AI does and which work people review.",
      },
    ],
    related: [{ href: "/blog/what-does-ai-bookkeeping-actually-mean", label: "What does \"AI bookkeeping\" actually mean?" }, guide, switchBookkeepers, multiEntity, services],
    nextStep: {
      title: "If you want finance handled rather than just recorded, tell us about your business.",
      body: "The Porter team will recommend a plan and a scope.",
    },
  },
  {
    path: "/compare/quickbooks-live-alternative",
    label: "QuickBooks Live alternative",
    title: "QuickBooks Live Alternative: Intuit Expert Compared | Porter",
    description: "QuickBooks Live is now Intuit Expert Full Service Bookkeeping. See what it covers versus a managed finance team like Porter, who each fits, and how to switch.",
    h1: "A QuickBooks Live alternative: comparing Intuit Expert Full Service Bookkeeping and a managed finance team",
    lede: "QuickBooks Live is Intuit's bookkeeping service for QuickBooks Online. Intuit now also markets it as Intuit Expert Full Service Bookkeeping. A dedicated QuickBooks-certified bookkeeper categorizes transactions, reconciles accounts, and sends reports such as a profit and loss statement and a balance sheet. The service does not include sending invoices, paying bills, managing accounts receivable or payable, managing payroll, or preparing or filing tax returns. Porter is a finance team plus accounting software that can work alongside QuickBooks Online, or replace it, and covers bookkeeping and accounting, accounts receivable, accounts payable, payroll, taxes, and financial planning and analysis.",
    sections: [
      {
        kind: "prose",
        title: "What is QuickBooks Live, and what is it called now?",
        paragraphs: [
          "QuickBooks Live is still the name Intuit uses in its help articles for this bookkeeping service. On marketing and billing pages, Intuit also uses Intuit Experts and Intuit Expert Full Service Bookkeeping for the same full-service bookkeeping offer.",
          "Intuit Expert Full Service Bookkeeping is an add-on for businesses that already use QuickBooks Online and have filed taxes in the last calendar year. Intuit says you cannot sign up during a QuickBooks Online trial. Intuit also says you might not qualify if your business is extremely complex, deals in foreign or cryptocurrency, has heavily mingled business and personal expenses, or is legal at the state level but not necessarily the federal level. If you have historical records, Intuit reviews your books at the first appointment to confirm eligibility.",
          "The service has two phases: cleanup and monthly bookkeeping. During cleanup, the bookkeeper helps set up the chart of accounts, connect banks, and upload documents, then categorizes transactions and reconciles accounts. Intuit says cleanup takes about 30 days from the time the bookkeeper has everything needed. After cleanup, you are matched with a bookkeeper who handles the month-to-month work. Each month, that bookkeeper categorizes transactions and reconciles accounts, and can close the books, prepare a trial balance, and provide PDF copies of the profit and loss statement and balance sheet.",
          "Bookkeepers are described as QuickBooks Online ProAdvisor certified, with additional credentials that vary by person. Intuit says they are available Monday through Friday, 6:00 AM to 6:00 PM Pacific Time, with hours that vary by bookkeeper.",
        ],
      },
      {
        kind: "blocks",
        title: "What does Intuit Expert Full Service Bookkeeping include, and what does it leave to you?",
        blocks: [
          {
            p: "According to Intuit, the full-service bookkeeping offer includes:",
          },
          {
            ul: [
              "Cleanup of existing books, then ongoing monthly categorization and reconciliation",
              "A dedicated bookkeeper, personalized setup, and detailed business reports, including profit and loss and balance sheet",
              "The benefits of Intuit Expert Assisted, including tax resource support, product support, and business and financial coaching on books, taxes, and cash flow",
              "Insights to support financial decisions",
            ],
          },
          {
            p: "Intuit says the service does not include:",
          },
          {
            ul: [
              "Sending invoices or paying bills",
              "Managing inventory, accounts receivable, or accounts payable",
              "Financial advisory services, or tax advice specific to your business",
              "Preparing or filing income or sales tax returns, or creating and sending 1099s",
              "Managing payroll (Intuit notes that QuickBooks Online offers payroll as a separate product)",
              "Training on how to use QuickBooks Online",
            ],
          },
          {
            p: "You still manage invoices, bills, inventory, accounts receivable, and accounts payable. Each month, you provide bank and transaction information and any established accounting policies. Intuit's bookkeepers can share general tax resources, but they cannot prepare or file taxes for you.",
          },
        ],
      },
      {
        kind: "blocks",
        title: "What does a managed finance team like Porter cover?",
        blocks: [
          {
            p: "Porter is a finance team plus accounting software. The team handles the work across six connected areas:",
          },
          {
            ul: [
              "Bookkeeping and accounting, with current books, a monthly close, and financial reports you can use",
              "Accounts receivable: invoices sent, follow-up on money you are owed, and payments matched to invoices",
              "Accounts payable",
              "Payroll, including bonuses and commissions, and the ability to pay teams overseas",
              "Taxes: Porter prepares year-end books and hands them to your CPA, who prepares and files the returns. Porter does not replace your accountant or CPA.",
              "Financial planning and analysis",
            ],
          },
          {
            p: "You can ask questions about your books in the Porter app, in Slack, by text, or in ChatGPT or Claude. If you run more than one QuickBooks Online company, each company keeps its own books, and Porter rolls them into consolidated profit and loss and balance sheet reports. Matching activity between your companies is removed from the group report. Amounts that do not match stay visible for review.",
          },
        ],
      },
      {
        kind: "prose",
        title: "Who is each a fit for?",
        paragraphs: [
          "Intuit Expert Full Service Bookkeeping is a fit if you want to stay inside QuickBooks Online, you have already filed taxes in the last calendar year, and you want a dedicated bookkeeper to categorize transactions, reconcile accounts, and send monthly reports. It is also a fit if you are prepared to keep invoice sending, bill payment, collections, payables, and payroll on your own plate, or to buy those as separate products.",
          "Porter is a fit if you want a finance team that can take on more than the monthly books: receivables, payables, payroll, taxes, and planning, starting with the services you need and adding more as you grow. It is also a fit if you run more than one company, if your books are behind and you want them caught up in less than two weeks from the day Porter has access, or if you want to ask questions in the Porter app, Slack, text, ChatGPT, or Claude. You can stay on QuickBooks Online or move your books into Porter.",
          "Neither is a universal fit. If you only need monthly categorization and reconciliation in QuickBooks Online, Intuit's full-service bookkeeping may be enough. If you need a broader finance team, or group reporting across several companies, a managed finance team is the closer match.",
        ],
      },
      {
        kind: "prose",
        title: "Do I have to leave QuickBooks Online?",
        paragraphs: [
          "No. Intuit Expert Full Service Bookkeeping is an add-on to QuickBooks Online, and the books live in your QuickBooks Online account. If you cancel the expert service, you can keep your QuickBooks Online subscription and your file.",
          "With Porter, you can connect your existing QuickBooks Online account and have Porter work alongside it, or move your books into Porter and use Porter as your accounting system. The Porter team will help you choose the starting point.",
        ],
      },
      {
        kind: "blocks",
        title: "How does switching from QuickBooks Live to Porter work?",
        blocks: [
          {
            ol: [
              "Export or download your current financial statements, general ledger, and recent reconciliations from QuickBooks Online, and confirm you will keep access to the file.",
              "Tell Porter about your business, your current provider, and the software you use.",
              "The Porter team recommends a plan and a scope, then connects your systems.",
              "Porter catches up any months that are behind. Cleanup takes less than two weeks from the day Porter has access to your books and documents, whether you are two months behind or several years.",
              "From then on, the Porter team closes the books every month. You see current numbers and can ask questions in the Porter app, Slack, text, ChatGPT, or Claude.",
            ],
          },
          {
            p: "If you are currently in Intuit's cleanup phase, wait until you know which months are complete before the next provider takes over, so there is a clear handoff date.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "What is QuickBooks Live called now?",
        a: "Intuit still uses QuickBooks Live in its help articles. The same full-service bookkeeping offer is also sold as Intuit Expert Full Service Bookkeeping, under the Intuit Experts family of services.",
      },
      {
        q: "What does Intuit Expert Full Service Bookkeeping include?",
        a: "A dedicated bookkeeper cleans up your QuickBooks Online books, then categorizes transactions and reconciles accounts each month. The bookkeeper can close the books, prepare a trial balance, and provide profit and loss and balance sheet reports. Tax resource support and coaching benefits from Intuit Expert Assisted are included. Cleanup takes about 30 days from the time the bookkeeper has what they need.",
      },
      {
        q: "What does Intuit Expert Full Service Bookkeeping not include?",
        a: "It does not include sending invoices, paying bills, managing inventory, accounts receivable, or accounts payable, managing payroll, financial advisory services, tax advice specific to your business, or preparing or filing tax returns or 1099s.",
      },
      {
        q: "How is Porter different from QuickBooks Live?",
        a: "QuickBooks Live, or Intuit Expert Full Service Bookkeeping, is a bookkeeping add-on for QuickBooks Online. Porter is a finance team plus accounting software. In addition to bookkeeping and a monthly close, Porter can handle accounts receivable, accounts payable, payroll, taxes, and financial planning, and can consolidate more than one company.",
      },
      {
        q: "Does Porter work with QuickBooks Online?",
        a: "Yes. Connect your QuickBooks Online account and Porter works alongside it, or move your books into Porter and use Porter as your accounting system.",
      },
      {
        q: "How long does it take Porter to take over the books?",
        a: "Porter's cleanup work takes less than two weeks from the day it has access to your books and documents, whether you are two months behind or several years. After that, the team closes the books every month.",
      },
      {
        q: "Can Porter consolidate multiple QuickBooks Online companies?",
        a: "Yes. Each company keeps its own books, and Porter rolls them into group profit and loss and balance sheet reports. Matching activity between your companies is removed. Unmatched amounts stay visible for review.",
      },
      {
        q: "Will I lose my QuickBooks history if I switch?",
        a: "No. If you keep QuickBooks Online, your history stays in your file and Porter works alongside it. If you move your books into Porter, Porter brings over your past records and fills in any missing months before the monthly close starts.",
      },
    ],
    related: [services, multiEntity, booksCleanup, guide, { href: "/faq", label: "Common questions" }],
  },
  {
    path: "/compare/multi-entity-accounting",
    label: "Multi-entity accounting compared",
    title: "Multi-Entity Accounting Firms Compared | Porter",
    description: "Compare Porter with Saturn BPO, LedgerBPO, indinero, AccountingDepartment.com and Pilot on consolidation, QuickBooks Online, FP&A, AR/AP, payroll and tax.",
    h1: "Multi-entity accounting compared: Porter, Saturn BPO, LedgerBPO, indinero, AccountingDepartment.com and Pilot",
    lede: "Multi-entity accounting keeps a separate set of books for each company in a group and combines them into consolidated reports, with transactions between the companies removed so the group total reflects only business with outside parties. Porter, Saturn BPO, LedgerBPO, indinero, AccountingDepartment.com, and Pilot all offer some form of group reporting, but they differ in how consolidation works, which software they use, and how far the team goes beyond the books.",
    intro: [
      "This page compares those providers on scope, consolidation, QuickBooks Online support, financial planning and CFO coverage, accounts receivable and payable, payroll, tax, and best fit. It uses only what each provider states on its own public site. It does not include prices.",
    ],
    sections: [
      {
        kind: "prose",
        title: "What is multi-entity accounting?",
        paragraphs: [
          "Multi-entity accounting means each legal company keeps its own books, and the group also gets consolidated reports. Intercompany activity, such as management fees, loans, or sales between your companies, has to be recorded on both sides and then removed from the group total. Without that step, a group number can look like a simple sum and can count internal activity as outside growth.",
          "This work matters for owners and operators running several companies, LLCs, or locations, and for holdcos, search fund and roll-up operators, and family offices. It also matters when lenders, partners, or buyers want one view of the group.",
        ],
      },
      {
        kind: "table",
        title: "How do these providers compare?",
        columns: [
          "Criteria",
          "Porter",
          "Saturn BPO",
          "LedgerBPO",
          "indinero",
          "AccountingDepartment.com",
          "Pilot",
        ],
        rows: [
          [
            "Scope",
            "A finance team plus accounting software covering bookkeeping and accounting, accounts receivable, accounts payable, payroll, taxes, and financial planning and analysis.",
            "Outsourced controllership and accounting: books and reconciliations, a controller-run month-end close, financial statements, internal controls, and AP, AR, and payroll oversight.",
            "Outsourced accounting with a named accountant, a backup, and a team lead, covering bookkeeping, invoicing and accounts receivable, accounts payable, the month-end close, and reporting, inside the client's software.",
            "Accounting, tax, payroll, and controller and CFO advisory on one team.",
            "Bookkeeping, accounting, controller services, and fractional CFO advisory from a dedicated team.",
            "Bookkeeping, tax, and advisory for startups and small businesses. Operations (bills, invoicing, and payroll) and CFO services are available in addition to bookkeeping.",
          ],
          [
            "Multi-entity consolidation",
            "Each company keeps its own books. Porter produces consolidated profit and loss and balance sheet reports. Matching intercompany activity is removed. Unmatched amounts stay visible for review.",
            "Synchronized close across entities, intercompany matched and eliminated, consolidated profit and loss and balance sheet, per-entity statements, and capital accounts per member. Public pages describe a fit for operators with 3 to 25 entities.",
            "Separate ledgers for each entity, intercompany balances reconciled to zero, elimination entries, entity-level profit and loss and balance sheet, plus a consolidated trial balance and group statements each month.",
            "Every entity uses the same chart of accounts, accounting basis, and monthly close, then rolls into a group view. Formal consolidated statements with intercompany eliminations are scoped at the start if needed. The default group view is described as the sum of the entities.",
            "Entity-level books rolled into consolidated financial statements. Intercompany activity is recorded, reconciled, and eliminated as part of every monthly close.",
            "Consolidation, including elimination of intercompany balances and transactions, is available when related entities are disclosed and consolidated statements are purchased. Pilot also offers consolidated reporting for US entities with foreign subsidiaries. Pilot does not support foreign entities as the client.",
          ],
          [
            "QuickBooks Online support",
            "Connect QuickBooks Online and have Porter work alongside it, or move the books into Porter and use Porter as the accounting system.",
            "Works in QuickBooks Online, Xero, or NetSuite, and can consolidate across different systems. No forced migration.",
            "Works in the client's QuickBooks Online, Xero, Sage Intacct, NetSuite, Zoho Books, and other systems. The client keeps the software.",
            "Works primarily with QuickBooks Online and NetSuite. Described as a companion to an existing QuickBooks Online account. The client keeps the file.",
            "Works in QuickBooks, including QuickBooks Online and Desktop, Sage Intacct, and NetSuite, including structures that span more than one system.",
            "All Pilot bookkeeping is done in QuickBooks Online. Pilot can migrate books from Xero to QuickBooks Online.",
          ],
          [
            "FP&A and CFO coverage",
            "Financial planning and analysis is one of six service areas. Porter is a finance team plus software, and many operators use it in place of hiring a finance department.",
            "Controller-reviewed statements, KPI commentary, and a weekly cash and AR pulse are included. Fractional CFO advisory is available when the client is ready, and is not included by default.",
            "Controller services, budgeting, cash flow forecasting, KPI dashboards, and investor reporting are offered. A named fractional CFO service is not stated publicly.",
            "Controller and CFO advisory are core offerings, including monthly advisor reviews, forecasting, and planning.",
            "Controller services and fractional CFO leadership are offered, including budgets, forecasts, cash planning, and board and investor reporting, typically in higher service tiers.",
            "Separate CFO services cover forecasts, pricing, headcount planning, board preparation, and fundraise or acquisition support.",
          ],
          [
            "AR / AP",
            "Porter sends invoices, follows up on money you are owed, and matches payments to invoices. Accounts payable is one of the six service areas.",
            "Full accounts payable, including bill intake, approvals, and vendor payments, and full accounts receivable, including invoicing, dunning, and collections.",
            "Invoicing, reminders, collections, and cash application, plus accounts payable bill capture and approvals. The client approves and releases every payment. LedgerBPO states it never moves money.",
            "AR and AP processing and reporting are listed as part of the outsourced accounting service. Bill pay is offered with Bill.com.",
            "Accounts payable and accounts receivable are part of core bookkeeping.",
            "Accounts payable and receivable are not included in bookkeeping by default. They can be added through Pilot Operations, which handles bills, invoicing, reminders, and payment matching. The client retains approval and payment release.",
          ],
          [
            "Payroll",
            "Porter oversees payroll, including bonuses and commissions, and can pay teams overseas.",
            "Payroll oversight through the client's provider (Gusto, Rippling, or ADP). Saturn also lists payroll administration as included.",
            "Payroll journals and statutory workpapers, including payroll split across entities when staff are shared. The client or their agent files.",
            "Payroll services and payroll support, including payments and tax filings, are offered.",
            "Payroll journal entries are part of core bookkeeping. Public pages list integrations with payroll providers. Running payroll as a payroll bureau is not stated publicly.",
            "Payroll can be added through Pilot Operations. A payroll specialist runs payroll from approved inputs and manages the pay calendar. This is not included in bookkeeping by default.",
          ],
          [
            "Tax",
            "Porter prepares year-end books and hands them to your CPA, who prepares and files the returns. Porter does not replace your accountant or CPA.",
            "Federal and state income tax returns are handled through a tax partner, or Saturn can feed books to the client's existing tax advisor. Sales tax is reconciled per entity; filing stays with the CPA or sales-tax professional.",
            "Year-end packages are prepared for the client's CPA. LedgerBPO does not sign returns.",
            "Business tax services include planning and filing.",
            "Does not prepare tax returns or provide tax advice. Coordinates with the client's CPA and provides supporting schedules. Sales and use tax and 1099 support are listed.",
            "Pilot Tax is a separate service and includes federal, state, and city income tax preparation and 1099-NEC e-filing. Bookkeeping includes a handoff to a tax firm of the client's choice. Pilot does not currently offer sales tax services and does not file personal income taxes.",
          ],
          [
            "Best fit",
            "Founders and operators who want their finances handled, including startups, service businesses, restaurants, studios, search fund and roll-up operators, family offices, and groups with more than one company.",
            "Growing operators, especially multi-LLC groups. Public pages describe a fit for operators with 3 to 25 entities, and for verticals such as ecommerce, agencies, SaaS, and insurance. The stated specialty is US and Canadian small businesses.",
            "Business owners, accounting firms that need white-label capacity, and healthcare or transportation operators, in the US, UK, Canada, and Australia. Multi-entity pages describe groups of about three to fifteen entities without an in-house controller.",
            "Companies from early stage through complex multi-entity operations, including owner-operated location groups and investor-backed portfolios.",
            "Businesses from under $1 million to $100 million or more in revenue, including funded startups, professional services, government contractors, manufacturers, and technology companies, especially multi-entity and multi-state groups that want controller and CFO oversight.",
            "Startups and small businesses, with a stated specialty in high-growth technology startups, ecommerce, professional services, and nonprofits. US entities only. Foreign entities are not supported.",
          ],
        ],
      },
      {
        kind: "prose",
        title: "How does each provider handle consolidation?",
        paragraphs: [
          "The similarities are real: each of these providers can keep entity-level books and produce some kind of group view. The differences sit in the default, and in what you have to ask for.",
          "Porter keeps each company's books separate, in Porter or in QuickBooks Online, and rolls them into consolidated profit and loss and balance sheet reports as the books update. When both sides of an intercompany transaction are mapped and the amounts match, Porter removes it from the group report. Amounts that do not match stay visible so the team can review them. You can move from the consolidated result into any member company to see where a figure came from.",
          "Saturn BPO describes a synchronized monthly close across every entity, intercompany reconciliation that is meant to net to zero, capital accounts tracked per member, and a consolidated profit and loss and balance sheet alongside per-entity statements. It can consolidate from QuickBooks Online, Xero, or NetSuite, or normalize to one system.",
          "LedgerBPO posts each entity in the client's software, reconciles due-to and due-from balances to zero, prepares elimination entries, and delivers entity-level statements plus a consolidated trial balance and group statements after a second-accountant review.",
          "indinero emphasizes a consistent chart of accounts, the same accounting basis, and the same close date so entities can be compared. Its public multi-entity page says the group view adds up every entity on the same basis, and that formal consolidated statements with intercompany eliminations, or more than one currency, are scoped at the start if you need them. That distinction matters if you are comparing a comparable roll-up with a consolidation that removes intercompany activity.",
          "AccountingDepartment.com describes controller-led consolidation as part of the monthly close: entity-level reporting, intercompany eliminations, and consolidated financial statements, including support for acquisitions and for entities that sit on different systems.",
          "Pilot performs bookkeeping for the entity on the order form unless related entities are disclosed and consolidated financial statements are purchased. When consolidation is in scope, Pilot's bookkeeping policies say intercompany balances and transactions are eliminated. Pilot can also provide consolidated reporting for a US entity with foreign subsidiaries, but it does not support foreign entities as the client.",
        ],
      },
      {
        kind: "prose",
        title: "Who is each provider a fit for?",
        paragraphs: [
          "Choose based on the shape of the group and the work you want in one place, not on a single feature.",
          "Porter is a fit if you want a finance team plus software, you are on QuickBooks Online or willing to move into Porter, and you want consolidation included with the option to add receivables, payables, payroll, taxes, and planning. It is also a fit for search fund and roll-up operators, family offices, and owner-operators who do not yet have an in-house finance department.",
          "Saturn BPO is a fit if you want a controller-led close, you run several related LLCs, and you want AP, AR, payroll oversight, and income tax filing through a partner in one engagement, while staying on QuickBooks Online, Xero, or NetSuite.",
          "LedgerBPO is a fit if you want a named accountant working inside software you already own, you need invoicing and collections as well as the books, and you want intercompany accounts tied out every month. It may also be a fit for accounting firms that want white-label capacity, and for operators outside the US, since LedgerBPO serves the UK, Canada, and Australia as well.",
          "indinero is a fit if you want accounting, tax, payroll, and CFO advisory in one team, and you want consistent reporting across locations or portfolio companies. If you need formal consolidations with eliminations, that work should be scoped at the start, because the default group view is described as a sum of the entities.",
          "AccountingDepartment.com is a fit if you want an outsourced accounting department with controller and fractional CFO coverage, you may be moving toward audit-ready or board-level reporting, or you run a more complex, multi-state, or multi-system structure, including NetSuite or Sage Intacct.",
          "Pilot is a fit if you are a US startup or small business that wants bookkeeping in QuickBooks Online, with the option to add tax, operations, or CFO services. Consolidation is available when it is purchased and related entities are disclosed. It is not a fit if the client itself is a foreign entity.",
        ],
      },
      {
        kind: "prose",
        title: "Do I need to leave QuickBooks Online?",
        paragraphs: [
          "No, not with most of these providers, though the arrangement differs.",
          "Porter can connect each QuickBooks Online company and work alongside it, or you can move the books into Porter. Saturn BPO, LedgerBPO, indinero, and AccountingDepartment.com all work in QuickBooks Online, and some also work in Xero, NetSuite, or Sage Intacct. Pilot does its bookkeeping in QuickBooks Online and can migrate books from Xero.",
          "If your entities are already on different systems, Saturn BPO, LedgerBPO, and AccountingDepartment.com state that they can consolidate across platforms. Porter's public pages describe consolidation from Porter or QuickBooks Online. Pilot's public pages describe bookkeeping in QuickBooks Online.",
        ],
      },
      {
        kind: "steps",
        title: "How does Porter work with a multi-entity group?",
        items: [
          "Tell Porter about the companies in the group, the software you use, and what you want handled.",
          "The Porter team recommends a plan and a scope, then connects your systems.",
          "If any company's books are behind, Porter catches them up in less than two weeks from the day it has access to the books and documents.",
          "Each company keeps its own books. The team closes each company every month.",
          "Porter rolls the companies into group profit and loss and balance sheet reports, removes matching intercompany activity, and leaves unmatched amounts visible for review.",
          "You can ask questions in the Porter app, in Slack, by text, or in ChatGPT or Claude, and move from the group result into a member company to see what changed.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is multi-entity accounting?",
        a: "Multi-entity accounting keeps separate books for each legal company in a group and combines them into consolidated reports. Transactions between the companies are removed so the group total reflects only business with outside parties.",
      },
      {
        q: "Which of these providers offer multi-entity consolidation?",
        a: "Porter, Saturn BPO, LedgerBPO, AccountingDepartment.com, and Pilot all describe consolidation with intercompany activity removed or eliminated, though Pilot does this when consolidated statements are purchased. indinero provides a consistent group view as the sum of the entities, and scopes formal consolidated statements with intercompany eliminations at the start if you need them.",
      },
      {
        q: "Do I have to leave QuickBooks Online to get consolidated reports?",
        a: "No. Porter can connect each QuickBooks Online company and work alongside it, or you can move the books into Porter. Saturn BPO, LedgerBPO, indinero, and AccountingDepartment.com also work in QuickBooks Online. Pilot does its bookkeeping in QuickBooks Online.",
      },
      {
        q: "How does Porter handle intercompany transactions?",
        a: "When both sides are mapped and the amounts match, Porter removes them from the consolidated report. Unmatched amounts stay visible for review.",
      },
      {
        q: "How is indinero's group view different from formal consolidation?",
        a: "indinero's public multi-entity page says the group view adds up every entity on the same basis, so entities are comparable. If you need formal consolidated statements with intercompany eliminations, or more than one currency, indinero says it scopes that work with you at the start.",
      },
      {
        q: "Can Pilot consolidate a US parent and a foreign subsidiary?",
        a: "Pilot says it can provide US entities that have foreign subsidiaries with consolidated reporting. It also says it does not currently support foreign entities as the client.",
      },
      {
        q: "Is Porter software or a service?",
        a: "Both. Porter is a finance team that does the work, plus software you use to see the numbers and ask questions, in the Porter app, Slack, text, ChatGPT, or Claude.",
      },
    ],
    related: [multiEntity, searchFunds, familyOffices, services, guide, { href: "/faq", label: "Common questions" }],
    nextStep: {
      title: "Tell us about the companies in your group and what you want handled.",
      body: "The Porter team will recommend a plan and a scope.",
    },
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
    related: [services, multiEntity, booksCleanup, saleReady, searchFunds, familyOffices, restaurants, security, slack, quickbooksLive],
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
  const lines: string[] = [];
  if (page.article) lines.push(`By ${page.article.author}, ${page.article.jobTitle} of Porter`, "");
  lines.push(page.lede, "");
  for (const paragraph of page.intro ?? []) lines.push(absoluteLinks(paragraph), "");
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
        else if ("h3" in block) lines.push(`### ${block.h3}`, "");
        else if ("ul" in block) lines.push(...block.ul.map((item) => `- ${absoluteLinks(item)}`), "");
        else lines.push(...block.ol.map((item, index) => `${index + 1}. ${absoluteLinks(item)}`), "");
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
  const next = page.nextStep ?? { title: "Tell us about your business and what you want handled.", body: "The Porter team will recommend a plan and a scope." };
  lines.push("", `${next.title} ${next.body}`);
  return lines;
}
