const ORIGIN = "https://buildwithporter.com";

// Reason: the guide's Article JSON-LD needs its production publish date. Set this to the
// production publish day (ISO) when the page ships.
export const GUIDE_PUBLISH_DATE = "2026-12-14";
// Reason: the content batch 2 guides (Michael, Dec 13) publish on their own go-live day.
export const BATCH_2_PUBLISH_DATE = "2026-12-14";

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
export type TopicBlock = { p: string } | { h3: string } | { ul: string[] } | { ol: string[] } | { table: { columns: string[]; rows: string[][] } };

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
  article?: { author: string; jobTitle: string; datePublished: string; byline?: string };
  /** Service JSON-LD name, when it differs from the label. */
  serviceName?: string;
  serviceType?: string;
  areaServed?: string;
  /** Adds WebPage JSON-LD. */
  webPage?: boolean;
  /** BreadcrumbList JSON-LD, from the site root to this page. */
  breadcrumbs?: { name: string; path: string }[];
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
const faqLink = { href: "/faq", label: "Common questions" };
const aiGuide = { href: "/guides/ai-bookkeeping-firms", label: "AI bookkeeping firms guide" };
const aiBlog = { href: "/blog/what-does-ai-bookkeeping-actually-mean", label: "What does \"AI bookkeeping\" actually mean?" };
const monthEnd = { href: "/blog/month-end-close-checklist-small-business", label: "Month-end close checklist" };
const consolidatedLlcs = { href: "/blog/consolidated-financials-multiple-llcs", label: "Consolidated financials for multiple LLCs" };
const afterAcquisition = { href: "/blog/finance-checklist-after-acquiring-a-business", label: "Finance checklist after acquiring a business" };
const consolidateQbo = { href: "/blog/consolidate-multiple-companies-quickbooks-online", label: "Consolidate multiple companies in QuickBooks Online" };
const chooseFirm = { href: "/guides/how-to-choose-an-outsourced-bookkeeping-firm", label: "How to choose an outsourced bookkeeping firm" };
const outsourcedVsInHouse = { href: "/guides/outsourced-bookkeeping-vs-in-house-vs-software", label: "Outsourced vs in-house vs software" };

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
    { href: "/family-offices", label: "Family office accounting" },
    { href: "/fractional-cfo", label: "Fractional CFO support" },
    everyCompany,
    countedOnce,
    { href: "/use-cases/split-shared-bills", label: "Split shared bills" },
    multiEntityCompared,
    services,
  ],
};

export const TOPIC_PAGES: TopicPage[] = [
  {
    path: "/ai-bookkeeping",
    label: "AI bookkeeping",
    title: "AI Bookkeeping Services and Monthly Close | Porter",
    description: "Porter uses AI to help categorize transactions and match payments. The team reviews exceptions, reconciles accounts and closes the books each month.",
    h1: "AI bookkeeping with a team behind it.",
    lede: "Porter uses AI to help categorize transactions and match payments. The team reviews exceptions, reconciles accounts and closes the books each month.",
    heroCta: true,
    sections: [{"kind":"prose","title":"What happens when a payment looks unfamiliar?","paragraphs":["A payment to the same supplier might be inventory one month and equipment the next. Porter can flag an unfamiliar purchase for review before it changes your reports."]},{"kind":"prose","title":"Who approves the work?","paragraphs":["The Porter team reviews the books. You provide business context and keep control of payment approvals."]}],
    faqs: [{"q":"Which tasks can AI handle?","a":"AI can suggest categories and match payments to invoices. A person still needs to decide how to handle unusual transactions and review the close."},{"q":"How can I check a suggested match?","a":"Compare the amount, date and customer with the open invoice. A single deposit may include several invoices or a processing fee."}],
    related: [{"href":"/use-cases/learns-your-way","label":"Watch the demo"},{"href":"/blog/what-does-ai-bookkeeping-actually-mean","label":"How AI bookkeeping works"},{"href":"/guides/ai-bookkeeping-firms","label":"How to choose an AI bookkeeping firm"}],
  },
  {
    path: "/bookkeeping-software",
    label: "Bookkeeping software",
    title: "Bookkeeping Software for Business Owners | Porter",
    description: "Porter combines accounting software with a team that maintains your books. Ask a question in plain English and follow the answer back to the transactions.",
    h1: "Accounting software with a finance team that knows your business.",
    lede: "Porter combines accounting software with a team that maintains your books. Ask a question in plain English and follow the answer back to the transactions.",
    heroCta: true,
    sections: [{"kind":"prose","title":"Why did gross profit fall?","paragraphs":["Compare this month with last month. Open the expense that changed, then check the underlying charges. You can ask a follow-up without rebuilding a spreadsheet."]},{"kind":"prose","title":"Do I have to switch from QuickBooks?","paragraphs":["No. Porter can work with QuickBooks Online or serve as your accounting system. The right setup depends on what you already use."]}],
    faqs: [{"q":"What is included with the software?","a":"Porter combines a ledger and reporting tools with a team that maintains the books. You can ask questions about the figures and review the transactions behind them."},{"q":"How is this different from a spreadsheet?","a":"A spreadsheet captures a set of figures at a point in time. A report connected to the ledger can reflect a correction to a transaction without copying it to a second file."}],
    related: [{"href":"/use-cases/ask-your-books","label":"Watch the demo"},{"href":"/guides/outsourced-bookkeeping-vs-in-house-vs-software","label":"Software or outsourced bookkeeping?"},{"href":"/compare/quickbooks-live-alternative","label":"Compare QuickBooks Live"}],
  },
  {
    path: "/controller-services",
    label: "Controller services",
    title: "Controller Services and Month-End Close | Porter",
    description: "A controller oversees the accuracy of the books. Porter helps manage reconciliations, outstanding items and monthly reporting so you can see what still needs attention.",
    h1: "Controller support for a reliable close.",
    lede: "A controller oversees the accuracy of the books. Porter helps manage reconciliations, outstanding items and monthly reporting so you can see what still needs attention.",
    heroCta: true,
    sections: [{"kind":"prose","title":"What is holding up the close?","paragraphs":["A customer payment cleared the bank but the invoice still looks unpaid. Match the deposit to the invoice before reporting receivables or following up with the customer."]},{"kind":"prose","title":"When does a bookkeeper need help from a controller?","paragraphs":["Look for recurring corrections, unexplained balances or a close that depends on one person’s spreadsheet. These are signs that the process needs more oversight."]}],
    faqs: [{"q":"What does a controller review at month-end?","a":"A controller reviews reconciliations, unpaid invoices, outstanding bills and unusual changes before the team shares the financial statements."},{"q":"What should I expect to see after close?","a":"Ask for a balance sheet, a profit and loss statement and an explanation of unresolved items. A useful close also identifies who will follow up on each item."}],
    related: [{"href": "/fractional-cfo", "label": "Fractional CFO support"}, {"href":"/use-cases/month-end-handled","label":"Watch the demo"},{"href":"/guides/fractional-cfo-vs-controller-vs-bookkeeper","label":"Compare finance roles"},{"href":"/blog/month-end-close-checklist-small-business","label":"Month-end close checklist"}],
  },
  {
    path: "/fractional-cfo",
    label: "Fractional CFO",
    title: "Fractional CFO for Small Business | Porter Finance Team",
    description: "A fractional CFO for your small business, backed by a finance team and software. Cash forecasts, budgets, hiring and growth decisions, built on books that close every month.",
    h1: "Fractional CFO services for small businesses",
    lede: "A fractional CFO gives a small business senior financial leadership on a part-time basis: cash forecasts, budgets, and analysis for decisions such as hiring, pricing, borrowing and growth. Porter provides fractional CFO support as part of a managed finance service, an enterprise-grade finance team plus modern accounting software, so the planning is built on books that close every month.",
    heroCta: true,
    serviceName: "Fractional CFO services",
    areaServed: "US",
    breadcrumbs: [{"name": "Porter", "path": "/"}, {"name": "Fractional CFO", "path": "/fractional-cfo"}],
    sections: [
      {"kind": "blocks", "title": "What does a fractional CFO do?", "blocks": [{"p": "A fractional CFO looks forward. The work usually includes:"}, {"ul": ["Cash flow forecasts that show whether cash will cover payroll, vendors and debt payments.", "An annual budget and monthly comparison of actual results against the budget.", "Scenario planning for hiring, pricing, new locations, equipment or expansion.", "Financial and operating models for lenders, investors or a sale.", "KPIs and commentary that explain what changed and why.", "Support with lenders, investors and board reporting."]}, {"p": "A fractional CFO does not replace the bookkeeping underneath. Forecasts are only as reliable as the books they start from."}]},
      {"kind": "blocks", "title": "Fractional CFO vs controller vs bookkeeper", "blocks": [{"table": {"columns": ["Role", "Main job", "Question it answers"], "rows": [["Bookkeeper", "Records and reconciles transactions", "What happened?"], ["Controller", "Owns the monthly close, controls and accuracy of the financial statements", "Can I trust these numbers?"], ["Fractional CFO", "Uses reliable numbers to plan and weigh decisions", "What should we do next?"]]}}, {"p": "Most small businesses need accurate books and a reliable close before CFO planning adds value. Our guide to [fractional CFO vs controller vs bookkeeper](/guides/fractional-cfo-vs-controller-vs-bookkeeper) explains each role in more detail."}]},
      {"kind": "blocks", "title": "When does a small business need a fractional CFO?", "blocks": [{"p": "Signs that a small business needs a fractional CFO:"}, {"ul": ["You make hiring, pricing or expansion decisions without a cash forecast.", "Cash feels tight even when the profit and loss statement shows a profit.", "A lender or investor asks for a budget or forecast you do not have.", "You run more than one company and cannot see the group clearly.", "You are preparing to borrow, raise money, buy a business or sell.", "You have outgrown a bookkeeper but do not need a full-time CFO."]}]},
      {"kind": "blocks", "title": "What does Porter deliver as your fractional CFO?", "blocks": [{"p": "Porter combines the finance team that keeps your books with the planning work a fractional CFO does:"}, {"ul": ["Books that close every month, so forecasts start from reconciled numbers.", "Cash forecasts and budgets compared with actual results.", "Scenario comparisons, such as whether you can afford a new hire now or next quarter.", "Financial and operating models, including custom objects set up for how your business runs.", "Dashboards, and answers to questions about your numbers in the Porter app, by text, in Slack, or in ChatGPT or Claude.", "Consolidated financials across several entities, with automated eliminations and expense allocations.", "Receivables, payables and payroll oversight handled by the same team, so planning and day-to-day finance stay connected."]}, {"h3": "Can we afford a new hire?"}, {"p": "Compare two cash forecasts. In one, the hire starts next month. In the other, the start date moves back one quarter. Look at the lowest cash balance in each scenario before choosing."}, {"p": "If your books are behind, Porter catches them up in less than 2 weeks from the day it has access to your books and documents, then keeps them current."}]},
      {"kind": "blocks", "title": "Who is Porter's fractional CFO support for?", "blocks": [{"ul": ["Owner-operators who want to plan ahead but do not have a finance leader.", "Multi-entity operators, family offices, search funds and PE roll-ups that need group forecasts and reporting.", "Restaurants and restaurant groups planning new locations or watching margins.", "Businesses that want bookkeeping, controller work and CFO planning from one team."]}]},
      {"kind": "blocks", "title": "How to choose a fractional CFO", "blocks": [{"p": "Ask each provider:"}, {"ul": ["Will you work from my books, and who keeps them accurate?", "What will I receive every month, and how often will we meet?", "Can you build a forecast and model scenarios for my decisions?", "How do you handle more than one entity?", "What is out of scope, such as tax preparation or audits?"]}]},
    ],
    faqs: [
      {"q": "What is a fractional CFO?", "a": "A fractional CFO is a senior finance leader who works with a business part-time. The role focuses on forecasting, budgeting, cash planning and decisions such as hiring, pricing, borrowing and growth."},
      {"q": "What is the difference between a fractional CFO and a bookkeeper?", "a": "A bookkeeper records and reconciles transactions so the books are accurate. A fractional CFO uses those numbers to plan ahead and evaluate decisions."},
      {"q": "Do I need clean books before working with a fractional CFO?", "a": "Yes, reliable books make forecasts trustworthy. If your books are behind, Porter catches them up in less than 2 weeks from the day it has access, then keeps them current with a monthly close."},
      {"q": "Can Porter act as my fractional CFO and do my bookkeeping?", "a": "Yes. Porter is a finance team plus software. The same team can keep your books, close them monthly, and handle cash forecasts, budgets and planning."},
      {"q": "Does Porter work with QuickBooks Online?", "a": "Yes. Connect your existing QuickBooks Online account and have Porter work alongside it, or move your books into Porter."},
      {"q": "Can I ask Porter questions about my forecast?", "a": "Yes. You can ask questions in the Porter app, by text, in Slack, or in ChatGPT or Claude, and follow the answer back to the numbers behind it."},
    ],
    related: [
      {"href": "/use-cases/before-you-hire", "label": "Watch the demo"},
      {"href": "/guides/fractional-cfo-vs-controller-vs-bookkeeper", "label": "Fractional CFO vs controller vs bookkeeper"},
      {"href": "/blog/when-does-a-small-business-need-a-cfo", "label": "When do you need a CFO?"},
      {"href": "/controller-services", "label": "Controller services"},
      {"href": "/books-cleanup", "label": "Books cleanup"},
      {"href": "/guides/outsourced-accounting-for-multi-entity-companies", "label": "Outsourced accounting for multi-entity companies"},
      {"href": "/blog/how-much-cash-should-your-business-hold", "label": "How much cash should you hold?"},
    ],
  },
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
    related: [{"href": "/fractional-cfo", "label": "Fractional CFO support"}, 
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
    title: "Family Office Accounting Services and Software | Porter",
    description: "Family office accounting from a finance team plus software: books for every entity, consolidated reporting for principals, intercompany balances reconciled.",
    h1: "Family office accounting services, with software for every entity",
    lede: "Family office accounting keeps accurate books for every entity a family owns, reconciles money moving between them, and produces consolidated reports that principals and their advisers can rely on. Porter provides family office accounting as a service and software together: a finance team does the work, and modern accounting software lets the office see every entity and the whole group.",
    intro: ["Family offices are one of Porter's proven segments. Reporting for each family office is set up per client with custom objects, so it follows how the family and its entities are organized."],
    heroCta: true,
    serviceName: "Family office accounting services",
    breadcrumbs: [{"name": "Porter", "path": "/"}, {"name": "Family offices", "path": "/family-offices"}],
    sections: [
      {"kind": "blocks", "title": "Family office accounting software or a service: which do you need?", "blocks": [{"p": "The query has two halves, and most family offices need both."}, {"table": {"columns": ["Option", "What it gives you", "What it leaves to you"], "rows": [["Accounting software only", "A ledger, entities and reports", "Entering, reconciling and reviewing the books, and preparing reports"], ["Accounting service only", "People who keep the books", "Seeing and asking about the numbers between reports"], ["Porter: finance team plus software", "A team that keeps and closes the books for each entity, plus software where the office can see, ask about and direct its finances", "Decisions and oversight"]]}}]},
      {"kind": "blocks", "title": "What does family office accounting include?", "blocks": [{"ul": ["Separate books for each entity, such as operating companies, holding companies and real estate entities.", "A consistent chart of accounts so entities can be compared and combined.", "Intercompany loans, transfers, shared expenses and management fees recorded on both sides and reconciled.", "Consolidated profit and loss and balance sheet reports, with automated eliminations and expense allocations.", "Reporting for principals and their advisers.", "Receivables, payables and payroll oversight for operating companies.", "Year-end books handed to the family's CPA.", "Budgets, forecasts and financial and operating models."]}, {"h3": "Where did the cash move?"}, {"p": "When a holding company lends cash to an operating business, both ledgers need to agree. The group report removes the internal loan while the separate books retain each side."}]},
      {"kind": "blocks", "title": "How does Porter work for a family office?", "blocks": [{"ul": ["The Porter team keeps the books for each entity and closes them every month.", "Balances between entities are reconciled, and matching activity between entities is removed from consolidated reports. Unmatched amounts stay visible for review.", "The office can move from the group result into any entity to see what drove a change.", "Principals and staff can see dashboards and ask questions in the Porter app, by text, in Slack, or in ChatGPT or Claude.", "Books that are behind are caught up in less than 2 weeks from the day Porter has access to the books and documents.", "Porter works with QuickBooks Online, or books can move into Porter. Porter can convert QuickBooks Desktop files to QuickBooks Online and then migrate them to Porter."]}]},
      {"kind": "blocks", "title": "What Porter does not cover", "blocks": [{"p": "Porter handles operating-company and entity bookkeeping, accounting and reporting. Investment advisers and tax professionals keep their own responsibilities. Porter prepares year-end books and hands them to the family's CPA, who prepares and files returns."}, {"h3": "Does this include managing investments?"}, {"p": "This work covers operating-company bookkeeping and reporting. Your investment advisers and tax professionals retain their own responsibilities."}]},
      {"kind": "blocks", "title": "Who is Porter's family office accounting for?", "blocks": [{"ul": ["Family offices that own operating companies and want reliable books for each one.", "Offices with holding companies, real estate entities or several LLCs that need consolidated reporting.", "Families whose books are kept by different people or systems and do not agree.", "Offices that want a finance team without building a full in-house department."]}]},
      {"kind": "blocks", "title": "How to choose a family office accounting provider", "blocks": [{"p": "Ask each provider:"}, {"ul": ["How many entities can you support, and how do you bring in a new one?", "How do you record and reconcile loans and shared costs between entities?", "Can I see a consolidated report with intercompany activity removed?", "Who reviews the books, and how do principals get answers between reports?", "What is out of scope, such as investment accounting or tax preparation?"]}]},
    ],
    faqs: [
      {"q": "What is family office accounting?", "a": "Family office accounting is the bookkeeping, accounting and reporting for the entities a family owns. It includes keeping each entity's books, reconciling money moving between entities, and preparing consolidated reports for principals."},
      {"q": "Should a family office use accounting software or an accounting service?", "a": "Most family offices need both: software to hold the books and reports, and people to keep them accurate. Porter provides a finance team plus software, so the office gets the work done and can see and ask about the numbers."},
      {"q": "Can Porter consolidate several family entities?", "a": "Yes. Each entity keeps its own books, and Porter produces consolidated profit and loss and balance sheet reports with automated eliminations and expense allocations."},
      {"q": "Does Porter manage investments for a family office?", "a": "No. Porter covers operating-company and entity bookkeeping and reporting. Investment advisers and tax professionals retain their own responsibilities."},
      {"q": "Does Porter work with QuickBooks Online?", "a": "Yes. Connect existing QuickBooks Online accounts and have Porter work alongside them, or move the books into Porter."},
      {"q": "How quickly can Porter clean up family office books that are behind?", "a": "Less than 2 weeks from the day Porter has access to the books and documents."},
    ],
    related: [
      {"href": "/use-cases/every-company", "label": "Watch the demo"},
      {"href": "/blog/family-office-accounting-for-operating-companies", "label": "Family office accounting"},
      {"href": "/blog/consolidated-financials-multiple-llcs", "label": "Consolidated financials for multiple LLCs"},
      {"href": "/guides/outsourced-accounting-for-multi-entity-companies", "label": "Outsourced accounting for multi-entity companies"},
      {"href": "/compare/multi-entity-accounting", "label": "Multi-entity accounting firms compared"},
    ],
    nextStep: {
      title: "Tell us about the companies the family owns and what you want handled.",
      body: "The Porter team will recommend a plan and a scope.",
    },
  },
  {
    path: "/restaurants",
    label: "Restaurants",
    title: "Restaurant Bookkeeping Services for Owners and Groups | Porter",
    description: "Restaurant bookkeeping services from a finance team plus software: POS sales matched to deposits, delivery fees, tips, payroll oversight, prime cost by location.",
    h1: "Restaurant bookkeeping services for owners and restaurant groups",
    lede: "Restaurant bookkeeping services keep a restaurant's books accurate by matching point-of-sale sales to bank deposits, recording delivery platform fees, tips and sales tax correctly, tracking food and labor costs, and closing the books every month. Porter provides restaurant bookkeeping services through a finance team plus modern accounting software, for single restaurants and multi-location groups.",
    intro: ["Restaurants are one of Porter's proven segments. Restaurant reporting is set up for each client with custom objects, so the books reflect how your restaurants actually run."],
    heroCta: true,
    serviceName: "Restaurant bookkeeping services",
    serviceType: "Bookkeeping and accounting for restaurants",
    breadcrumbs: [{"name": "Porter", "path": "/"}, {"name": "Restaurants", "path": "/restaurants"}],
    sections: [
      {"kind": "blocks", "title": "What do restaurant bookkeeping services include?", "blocks": [{"p": "A restaurant bookkeeping service should cover:"}, {"ul": ["Daily or weekly POS sales recorded by category, with sales tax kept separate from revenue.", "POS sales matched to bank deposits, including card processor batches and timing differences.", "Delivery platform payouts recorded gross, with platform fees shown separately.", "Tips and service charges recorded correctly, including tips paid through payroll.", "Payroll oversight, including hourly staff, overtime and tip reporting.", "Vendor bills, invoices and payments tracked so you know what you owe.", "Food, beverage and labor costs tracked so prime cost is clear.", "A monthly close and reports for each location and for the group.", "Year-end books handed to your CPA."]}]},
      {"kind": "blocks", "title": "Why is restaurant bookkeeping different?", "blocks": [{"p": "Restaurant money moves in small amounts, many times a day, through several channels. A sale can reach the bank days later, through a card processor or a delivery platform, with fees taken out. Cash tips, gift cards and comps add more adjustments. If these are recorded as one net deposit, sales look lower than they were and fees disappear from view."}, {"h3": "Why is the deposit smaller than sales?"}, {"p": "A delivery platform collected $1,000 and withheld $180 in fees. The $820 deposit is the payout. Keeping the fee separate makes it possible to compare the cost of each sales channel."}]},
      {"kind": "blocks", "title": "What is prime cost, and why track it?", "blocks": [{"p": "Prime cost is the cost of goods sold plus labor. Comparing prime cost with sales for the same period shows how much of each sales dollar goes to food, beverage and staff. Tracking it by location shows where margins changed and why."}, {"h3": "What is prime cost?"}, {"p": "Prime cost combines the cost of goods sold and labor. Compare it with sales for the same period at each location to see where margins changed."}]},
      {"kind": "blocks", "title": "How does Porter handle restaurant bookkeeping?", "blocks": [{"ul": ["The Porter team records POS sales, matches them to deposits and reconciles every bank and card account.", "Delivery fees, tips and sales tax are recorded separately so each channel's cost is visible.", "Porter oversees payroll and keeps labor costs in the books.", "Each location can be tracked on its own, and a group can see every location together.", "Groups with separate companies for each location get consolidated financials, with automated eliminations and expense allocations.", "Owners can see dashboards and ask questions about their numbers in the Porter app, by text, in Slack, or in ChatGPT or Claude.", "If the books are behind, Porter catches them up in less than 2 weeks from the day it has access to the books and documents.", "Porter works with QuickBooks Online, or your books can move into Porter."]}]},
      {"kind": "blocks", "title": "Who is Porter's restaurant bookkeeping for?", "blocks": [{"ul": ["Independent restaurant owners who do not trust their current numbers.", "Multi-location groups that want each location and the whole group in one view.", "Operators opening new locations who need consistent books from the start.", "Restaurant groups with separate entities that need consolidated reporting."]}]},
      {"kind": "blocks", "title": "How to choose a restaurant bookkeeping service", "blocks": [{"p": "Ask each provider:"}, {"ul": ["How do you match POS sales to bank deposits?", "How do you record delivery platform payouts and fees?", "Can I see prime cost by location every week or month?", "How do you handle tips and payroll?", "Who reviews the close, and how do I ask questions?", "What happens if my books are behind?"]}]},
    ],
    faqs: [
      {"q": "What are restaurant bookkeeping services?", "a": "Restaurant bookkeeping services record and reconcile a restaurant's sales, deposits, fees, tips, payroll, bills and expenses, and produce monthly reports. Good restaurant bookkeeping matches POS sales to bank deposits and tracks food and labor costs."},
      {"q": "Can Porter do bookkeeping for a restaurant group with several locations?", "a": "Yes. Porter tracks each location and gives the group one view. When locations are separate companies, Porter produces consolidated financials with automated eliminations and expense allocations."},
      {"q": "Does Porter work with my restaurant's POS and QuickBooks Online?", "a": "Porter reconciles POS activity with bank deposits and works with QuickBooks Online, or your books can move into Porter. The Porter team confirms your setup on the first call."},
      {"q": "How quickly can Porter catch up restaurant books that are behind?", "a": "Less than 2 weeks from the day Porter has access to your books and documents, whether you are two months behind or several years."},
      {"q": "Does Porter prepare my restaurant's tax returns?", "a": "No. Porter prepares year-end books and hands them to your CPA, who prepares and files the returns."},
      {"q": "Can I ask questions about my restaurant's numbers?", "a": "Yes. You can ask in the Porter app, by text, in Slack, or in ChatGPT or Claude."},
    ],
    related: [
      {"href": "/use-cases/what-changed", "label": "Watch the demo"},
      {"href": "/blog/multi-location-restaurant-bookkeeping", "label": "Multi-location restaurant bookkeeping"},
      {"href": "/guides/outsourced-accounting-for-multi-entity-companies", "label": "Outsourced accounting for multi-entity companies"},
      {"href": "/books-cleanup", "label": "Books cleanup"},
      {"href": "/fractional-cfo", "label": "Fractional CFO"},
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
          "A [fractional CFO](/fractional-cfo) works part time on forecasting, budgeting, cash planning and conversations with investors and lenders. The role depends on reliable books and a reliable close; a CFO working from unreconciled books is guessing.",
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
    related: [{"href": "/fractional-cfo", "label": "Fractional CFO services"}, 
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
    path: "/compare/bench-alternatives",
    label: "Bench alternatives",
    title: "Bench Alternatives: Bookkeeping Services Compared | Porter",
    description: "Looking for Bench alternatives? Compare bookkeeping services and managed finance teams on scope, where your books live, multi-entity support and who reviews the work.",
    h1: "Bench alternatives: bookkeeping services and managed finance teams compared",
    lede: "The main alternatives to Bench bookkeeping are other done-for-you bookkeeping services such as Pilot, Xendoo, Bookkeeper360 and QuickBooks Live (now also sold as Intuit Expert Full Service Bookkeeping), AI-native platforms such as Digits, Puzzle and Zeni, an independent bookkeeper or CPA firm, and a managed finance team such as Porter that combines bookkeeping with receivables, payables, payroll, year-end books for your CPA and planning. The right choice depends on how much of your finance work you want handled, whether your books live in QuickBooks Online, and whether you run more than one company.",
    intro: ["Porter is a managed finance service: an enterprise-grade finance team plus modern accounting software for startups and small businesses. If you are comparing Bench alternatives, this page explains what Bench does, the kinds of alternatives available, and the questions that separate them."],
    webPage: true,
    breadcrumbs: [{"name": "Home", "path": "/"}, {"name": "Comparisons", "path": "/compare"}, {"name": "Bench alternatives", "path": "/compare/bench-alternatives"}],
    sections: [
      {"kind": "blocks", "title": "What is Bench?", "blocks": [{"p": "Bench is an online bookkeeping service. A dedicated bookkeeper does your books each month, and software lets you see your financials. Bench offers bookkeeping plans and a bookkeeping plus tax plan, and it catches up past months when you start. Bench is built for small businesses with straightforward books, such as local services, agencies and retail."}]},
      {"kind": "blocks", "title": "Why do businesses look for Bench alternatives?", "blocks": [{"p": "Owners usually start looking for an alternative when their needs grow beyond monthly bookkeeping. Common reasons:"}, {"ul": ["You need more than the monthly books, such as invoicing and collections, bill payment, payroll or cash planning.", "You run more than one company and need consolidated financials.", "You want your books to stay in QuickBooks Online.", "Your books are behind or messy and need a cleanup before monthly work can start.", "You want to ask questions about your numbers and get answers tied to the transactions."]}]},
      {"kind": "blocks", "title": "What kinds of Bench alternatives are there?", "blocks": [{"p": "There are four main kinds of alternatives. Each fits a different need."}, {"table": {"columns": ["Kind of alternative", "What it is", "Often a fit when"], "rows": [["Done-for-you bookkeeping services", "A bookkeeper or team keeps your monthly books and sends reports. Examples include Pilot, Xendoo, Bookkeeper360 and Intuit Expert Full Service Bookkeeping.", "You mainly need monthly categorization, reconciliation and reports."], ["AI-native accounting platforms", "Software that categorizes and reconciles with AI, sometimes with an accountant reviewing the work. Examples include Digits, Puzzle and Zeni.", "You or your accountant want to work in a newer accounting platform."], ["Independent bookkeeper or CPA firm", "A local or remote professional keeps your books, sometimes alongside tax work.", "You value a single person who knows your business and local rules."], ["Managed finance team", "A finance team plus software that can cover bookkeeping, receivables, payables, payroll, year-end books for your CPA and planning. Porter is in this group.", "You want a team to run more of the finance function, or you run several entities."]]}}]},
      {"kind": "blocks", "title": "How do the alternatives compare?", "blocks": [{"p": "Compare every option on the same points, not on marketing claims."}, {"table": {"columns": ["Question to ask", "Why it matters"], "rows": [["Where will my books live?", "Some services use their own platform. Moving later is easier if you can export a full general ledger."], ["Who does the work, and who reviews it?", "Ask who categorizes transactions, who reviews the close and how exceptions are handled."], ["What is included beyond bookkeeping?", "Invoicing, collections, bill payment and payroll may be separate."], ["How are several entities handled?", "Ask whether each entity gets its own close and whether you get consolidated reports with intercompany activity removed."], ["How are behind books handled?", "Ask how long cleanup takes and what you need to provide."], ["How do I ask questions?", "Some providers answer by email or call. Others also let you ask in tools you already use."], ["What happens at year-end?", "Ask what package your CPA receives and whether the provider prepares tax returns."], ["How do I leave?", "Ask how you get your data back if you switch."]]}}]},
      {"kind": "blocks", "title": "Where does Porter fit?", "blocks": [{"p": "Porter is a fit for owners who want a finance team to do the work, with software that lets them see, ask about and direct their finances. Porter is not bookkeeping software on its own."}, {"p": "What Porter covers:"}, {"ul": ["Bookkeeping and accounting, with a monthly close and financial reports you can use.", "Accounts receivable: invoices sent, follow-up on money you are owed, and payments matched to invoices.", "Accounts payable.", "Payroll: Porter oversees payroll, including bonuses and commissions.", "Taxes: Porter prepares year-end books and hands them to your CPA, who prepares and files the returns. Porter does not replace your accountant.", "Financial planning and analysis, including financial and operating models.", "Consolidated financials across several entities, with automated eliminations and expense allocations.", "Cleanup: Porter catches up books that are behind in less than 2 weeks from the day it has access to your books and documents.", "QuickBooks Online: connect your existing QuickBooks Online account and have Porter work alongside it, or move your books into Porter. Porter can convert QuickBooks Desktop files to QuickBooks Online and then migrate them to Porter.", "Questions: ask about your books in the Porter app, by text, in Slack, or in ChatGPT or Claude."]}, {"p": "Porter may be more than you need if you only want monthly categorization and reconciliation for one simple business. In that case a done-for-you bookkeeping service or an independent bookkeeper can be a good fit."}]},
      {"kind": "blocks", "title": "How do you switch from Bench to another provider?", "blocks": [{"ol": ["Export your financial statements, general ledger and recent reconciliations, and confirm you keep access to your records.", "List the months that are complete and the months that are behind, so there is a clear handoff date.", "Tell the new provider about your business, your accounts and the software you use.", "Have the new provider catch up any months that are behind and reconcile every bank and card account.", "Start the monthly close with the new provider from the handoff date."]}, {"p": "Our guide on [how to switch bookkeepers](/blog/how-to-switch-bookkeepers) walks through each step."}]},
    ],
    faqs: [
      {"q": "What are the best alternatives to Bench?", "a": "The best alternative depends on what you need. Done-for-you bookkeeping services such as Pilot, Xendoo, Bookkeeper360 and Intuit Expert Full Service Bookkeeping cover monthly books. AI-native platforms such as Digits, Puzzle and Zeni center on newer accounting software. A managed finance team such as Porter covers bookkeeping plus receivables, payables, payroll, year-end books for your CPA and planning."},
      {"q": "Is Bench still operating?", "a": "Yes. Bench's website is live and offers bookkeeping plans, and Bench describes itself as operating today as an Employer.com company."},
      {"q": "Can I keep my books in QuickBooks Online if I leave Bench?", "a": "It depends on where your books are kept today. Ask your current provider for a full export of your general ledger and reports. With Porter, you can connect an existing QuickBooks Online account or move your books into Porter."},
      {"q": "What should I look for in a Bench alternative if I have more than one company?", "a": "Look for a provider that keeps separate books for each entity, reconciles money moving between them, and produces consolidated profit and loss and balance sheet reports with that activity removed."},
      {"q": "Does Porter replace my accountant?", "a": "No. Porter prepares year-end books and hands them to your CPA, who prepares and files the returns."},
      {"q": "How long does it take Porter to catch up books that are behind?", "a": "Less than 2 weeks from the day Porter has access to your books and documents, whether you are two months behind or several years."},
    ],
    related: [
      {"href": "/compare/quickbooks-live-alternative", "label": "QuickBooks Live alternative"},
      {"href": "/books-cleanup", "label": "Books cleanup"},
      {"href": "/guides/how-to-choose-an-outsourced-bookkeeping-firm", "label": "How to choose an outsourced bookkeeping firm"},
      {"href": "/guides/outsourced-accounting-for-multi-entity-companies", "label": "Outsourced accounting for multi-entity companies"},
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
  {
    path: "/guides/how-to-choose-an-outsourced-bookkeeping-firm",
    label: "How to choose an outsourced bookkeeping firm",
    title: "How to Choose an Outsourced Bookkeeping Firm",
    description: "A practical checklist for choosing an outsourced bookkeeping firm: scope, review process, entities, payroll, security, onboarding and exit terms.",
    h1: "How to choose an outsourced bookkeeping firm: a 10-question checklist",
    lede: "Choose an outsourced bookkeeping firm by testing how it works, not how it sells. Ask what exactly it delivers each month, who reviews the work, how it handles your entities, payroll and unusual transactions, how it protects your data, and how you leave if it is not working. A firm that answers those ten questions plainly and in writing is a better bet than one with the longest feature list.",
    intro: ["Most bookkeeping firms look alike on a website. They promise accurate books, a fast close and friendly people. The difference shows up months later, when a number is wrong, a person leaves, or you need something the firm never agreed to do. This checklist is built to surface those differences before you sign. It works whether you are choosing between a traditional firm, a software-led service, or a managed finance service like Porter (buildwithporter.com). We run it against ourselves at the end.\n"],
    article: { author: "Michael Fajardo", jobTitle: "CEO", datePublished: BATCH_2_PUBLISH_DATE, byline: "By Michael Fajardo, The CFO Playbook" },
    sections: [
      {
        kind: "blocks",
        title: "What should an outsourced bookkeeping firm deliver every month?",
        blocks: [
          { p: "Ask for the monthly deliverables as a list, not a promise." },
          { p: "A reasonable baseline is bank and card reconciliations, categorized transactions, a closed period, a Profit and Loss, a Balance Sheet and a short note on anything unusual. Beyond that, ask whether the scope includes bill pay and invoicing, payroll, sales tax, and reporting such as cash flow or budget versus actual." },
          { p: "The red flag is vague scope. If the firm cannot tell you what you get on the tenth of the month, you will find out on the twentieth." },
        ],
      },
      {
        kind: "blocks",
        title: "Who actually reviews the work?",
        blocks: [
          { p: "This is the most useful question on the list. Ask who does the work, who reviews it, and what a review means." },
          { ul: ["Is the work done by a person, by software, or by software with a person checking the exceptions?", "Is the reviewer a different person from the preparer?", "Can you see what was changed and why?"] },
          { p: "AI and automation are now common in this category, and that is fine. The point is accountability. When a transaction is miscategorized, someone should be responsible for catching it. For more on separating real AI work from marketing, see [what AI bookkeeping actually means](/blog/what-does-ai-bookkeeping-actually-mean)." },
        ],
      },
      {
        kind: "blocks",
        title: "How does the firm handle more than one entity?",
        blocks: [
          { p: "If you have, or expect to have, more than one company, ask this early. Many firms are built for a single entity and treat the rest as extra work." },
          { p: "Ask how they record money moving between your companies, whether each entity keeps its own books, and whether they can produce a consolidated report with activity between your companies removed. Our page on [multi-entity bookkeeping](/multi-entity) explains the approach we take, and our comparison of [multi-entity accounting options](/compare/multi-entity-accounting) covers the categories of provider you will meet." },
        ],
      },
      {
        kind: "blocks",
        title: "What is included for payroll and taxes?",
        blocks: [
          { p: "These two words mean very different things in different contracts." },
          { p: "For payroll, ask whether the firm runs it, oversees it, or only records it. At Porter, we oversee payroll. Ask any firm to define its verb in the contract." },
          { p: "For taxes, ask whether the firm files returns or hands clean books to your CPA. At Porter, taxes means year-end books handed to your CPA. If a firm says \"tax-ready,\" ask what that includes." },
        ],
      },
      {
        kind: "blocks",
        title: "How does the firm treat messy or behind books?",
        blocks: [
          { p: "If your books are behind, ask how cleanup is scoped and billed, how long it takes, and whether the same team does cleanup and the monthly work. Some firms hand cleanup to a separate team. The risk is a gap in context between the two." },
          { p: "Also ask what the firm will not fix. A good answer names limits, such as records you must supply or a CPA decision it will not make for you. If you are catching up, our [books cleanup](/books-cleanup) page and the guide to [catching up on bookkeeping](/blog/how-to-catch-up-on-bookkeeping) show what a sensible process looks like." },
        ],
      },
      {
        kind: "blocks",
        title: "Who is your point of contact, and how fast do questions get answered?",
        blocks: [
          { p: "Ask for a named contact, a response time and a channel. Then test it before you sign. Send a real question to the sales contact and see how long it takes to get a real answer." },
          { p: "Also ask what happens when your contact is out. Firms that rely on one person per client can stall." },
        ],
      },
      {
        kind: "blocks",
        title: "How will you see your numbers?",
        blocks: [
          { p: "Ask to see a sample monthly package and the dashboard or reporting you would actually use. A financial statement that arrives as a PDF a month late is not the same as numbers you can ask questions of during the month." },
          { p: "Ask whether you can see the underlying transactions and whether you own the data. You should be able to export your books, in a usable form, at any time." },
        ],
      },
      {
        kind: "blocks",
        title: "How does the firm protect your data?",
        blocks: [
          { p: "You are handing over bank connections, vendor details and sometimes payroll data. Ask about access controls, who can see your data, how credentials are stored and how access is removed when someone leaves the firm. Look for a written security overview, like the one on our [security page](/security), and ask for the answers to be in the contract or a security document, not on a sales call." },
        ],
      },
      {
        kind: "blocks",
        title: "What does onboarding look like?",
        blocks: [
          { p: "Ask how long onboarding takes, what you must provide, and what the firm does in the first thirty days. Ask for the steps in order. A reasonable onboarding includes access to bank and card accounts, a review of the chart of accounts, opening balances and a first close you can check." },
          { p: "Be wary of onboarding that depends on you sending documents over several weeks with no plan for who chases what." },
        ],
      },
      {
        kind: "blocks",
        title: "How do you leave if it is not working?",
        blocks: [
          { p: "Ask about the contract term, notice period and what you receive on exit. You should get your accounting file, reconciliations and supporting documents in a form your next provider can use. Our guide to [switching bookkeepers](/blog/how-to-switch-bookkeepers) walks through what a clean handoff looks like." },
        ],
      },
      {
        kind: "blocks",
        title: "How do you score the answers?",
        blocks: [
          { p: "Give each of the ten areas a score of zero, one or two: zero for vague, one for acceptable, two for specific and in writing. Add the scores." },
          { ul: ["Anything below ten means you are buying on trust.", "Ten to fifteen means the firm is workable for simple books.", "Sixteen or higher means the firm has thought about the hard parts."] },
          { p: "Weight the areas that match your situation. If you have several entities, the entity question counts double. If your books are behind, so does cleanup." },
          { p: "To compare the kinds of providers you will see, read our guide to [AI bookkeeping firms](/guides/ai-bookkeeping-firms) and our explainer on [outsourced vs in-house vs software](/guides/outsourced-bookkeeping-vs-in-house-vs-software)." },
        ],
      },
      {
        kind: "blocks",
        title: "What would we ask Porter?",
        blocks: [
          { p: "Run the same checklist on us. Porter is a finance team plus software, a managed finance service, not bookkeeping software. We cover bookkeeping and accounting, accounts receivable, accounts payable, payroll oversight, and reporting, and we hand year-end books to your CPA. If the answers on this list do not fit what you need, we will say so." },
        ],
      },
    ],
    faqs: [
      { q: "What should I look for in an outsourced bookkeeping firm?", a: "Look for a defined monthly deliverable, a named reviewer, clear handling of your entities and payroll, written security practices, a structured onboarding and an exit process that returns your books in usable form." },
      { q: "How do I compare bookkeeping firms fairly?", a: "Ask every firm the same ten questions in writing and score the answers for specificity. Compare scope and review process before anything else, since two firms can describe the same service very differently." },
      { q: "What are red flags when hiring a bookkeeping firm?", a: "Vague scope, no named reviewer, no clear answer on what happens to your books if you leave, pressure to sign before you have seen a sample deliverable, and slow responses to pre-sale questions." },
      { q: "Should a bookkeeping firm file my taxes?", a: "Not necessarily. Many firms deliver clean books to your CPA and the CPA prepares and files the return. Ask each firm exactly what its tax scope is. At Porter, taxes means year-end books handed to your CPA." },
      { q: "How long does it take to switch to a new bookkeeping firm?", a: "It depends on the state of your books and how quickly access and documents are provided. Clean books can transition in a first monthly cycle. Behind or messy books take longer because cleanup comes first." },
    ],
    related: [{"href": "/compare/bench-alternatives", "label": "Bench alternatives"}, services, faqLink, multiEntity, security, booksCleanup, switchBookkeepers, monthEnd, outsourcedVsInHouse, aiGuide, multiEntityCompared],
  },
  {
    path: "/guides/outsourced-bookkeeping-vs-in-house-vs-software",
    label: "Outsourced vs in-house vs software",
    title: "Outsourced vs In-House Bookkeeping vs Software",
    description: "Software, an in-house bookkeeper or an outsourced firm? See how each option compares on cost drivers, control, risk and fit, and how to pick.",
    h1: "Outsourced bookkeeping vs in-house vs software: which fits your business?",
    lede: "Software is enough when your books are simple and someone on your team reviews them every month. An in-house bookkeeper fits when volume or daily judgment calls justify a dedicated person. Outsourced bookkeeping fits when you want a closed month on a schedule without hiring, and a managed finance service, a finance team plus software like Porter (buildwithporter.com), fits when you also need payroll oversight, several entities or reporting someone can explain.",
    intro: ["Most owners do not choose between these options on purpose. They start with software because it is quick, hire someone when it gets messy, and look for an outside firm when that person leaves or the business outgrows them. This guide lays the three options side by side so you can choose before the books force the decision.\n"],
    article: { author: "Michael Fajardo", jobTitle: "CEO", datePublished: BATCH_2_PUBLISH_DATE, byline: "By Michael Fajardo, The CFO Playbook" },
    sections: [
      {
        kind: "blocks",
        title: "What are the three ways to handle bookkeeping?",
        blocks: [
          { p: "**Software only.** You connect bank accounts to accounting software, set rules, and review the output yourself. The software can categorize transactions, match receipts and suggest reconciliations. A person on your side is still responsible for deciding what is right." },
          { p: "**An in-house bookkeeper.** An employee or a part-time contractor works inside your accounting system and your business. They know the vendors, the owner, and which odd transaction last March was a refund and not a sale." },
          { p: "**An outsourced firm.** An outside team runs the bookkeeping for you on a set schedule. Some firms are mostly people using standard tools. Some are mostly software with a reviewer. A few, including Porter, are a finance team that works inside software built for the job and covers more than the ledger." },
          { p: "Those three are not rigid categories. Plenty of owners run a mix: software for the daily feed, a part-time bookkeeper for the close, and a CPA for year-end." },
        ],
      },
      {
        kind: "blocks",
        title: "When is software enough?",
        blocks: [
          { p: "Software can carry the load when four things are true at once." },
          { ul: ["You have one entity and a modest number of transactions.", "Your revenue is simple to record, with few clearing accounts, deposits or platform payouts.", "Nobody outside the business, such as a lender, investor or buyer, depends on the monthly numbers.", "A named person on your team owns the monthly review and actually does it."] },
          { p: "The last point is where software-only setups fail most often. The tool did its job, and nobody looked. Errors then pile up quietly until tax time, when a CPA has to sort them out. Software does the repetitive part. It does not take accountability for the result." },
        ],
      },
      {
        kind: "blocks",
        title: "When does an in-house bookkeeper make sense?",
        blocks: [
          { p: "An in-house bookkeeper makes sense when the work is daily and the context lives inside your company. Common signs:" },
          { ul: ["You process enough invoices, bills and deposits that someone is busy with the books most of the week.", "Transactions need a conversation with operations before they can be coded.", "You want one person who can answer a question in five minutes."] },
          { p: "The tradeoff is that one person is a single point of failure. Vacations, turnover and sick days become close delays. A bookkeeper also tends to know the ledger better than the controls around it. Review, approvals and a second set of eyes usually have to be built by you. Hiring is also a management task, not just a payroll line, and many bookkeepers want a manager or a CPA who can answer their accounting questions." },
        ],
      },
      {
        kind: "blocks",
        title: "When does outsourced bookkeeping make sense?",
        blocks: [
          { p: "Outsourcing makes sense when you want the result, a closed and reviewed set of books on a predictable date, more than you want to manage the work." },
          { ul: ["You do not have enough work for a full-time hire but too much for you to carry.", "You want coverage for time off and turnover that does not depend on one person.", "You need cleanup, catch-up or a transition before you can rely on the numbers. Our [books cleanup](/books-cleanup) service exists for exactly that starting point.", "You want someone who has seen the same problem in other companies."] },
          { p: "What you give up is some closeness. An outside team learns your business through onboarding, documents and questions, not by sitting next to you. The better firms close that gap with a clear intake process, a named contact and written questions on anything unusual." },
        ],
      },
      {
        kind: "blocks",
        title: "Where does AI fit in each option?",
        blocks: [
          { p: "AI is now part of all three. Software vendors use it to categorize and match transactions. In-house bookkeepers use assistants to draft questions and summarize variances. Outsourced firms use it to speed up the repetitive work." },
          { p: "What AI does well is pattern work: a vendor that was coded to office supplies the last twelve times is probably office supplies again. What it handles poorly is judgment: a payment that could be a loan, an owner draw or an expense, a deposit that spans two invoices, or an entity paying another entity's bill." },
          { p: "So the useful question is not whether a provider uses AI. It is who is accountable when the AI is wrong, and how that gets caught. For a longer treatment, read [what AI bookkeeping actually means](/blog/what-does-ai-bookkeeping-actually-mean)." },
        ],
      },
      {
        kind: "table",
        title: "How do the three options compare?",
        columns: ["", "Software only", "In-house bookkeeper", "Outsourced firm"],
        rows: [
          ["Who does the work", "You or a team member", "One employee or contractor", "An outside team"],
          ["Best fit", "One simple entity, light volume", "Steady daily volume, deep context", "Owners who want a delivered close"],
          ["Main risk", "Nobody reviews the output", "One person, no backup", "Slow context transfer"],
          ["Covers time off", "No", "Only if you plan for it", "Yes, by design"],
          ["Handles several entities", "Possible, but manual", "Depends on the person", "Depends on the firm"],
          ["Reporting beyond the ledger", "Limited", "Depends on the person", "Depends on the firm"]
        ],
      },
      {
        kind: "blocks",
        title: "What are the hidden costs of each?",
        blocks: [
          { p: "Every option carries costs that do not show up on a price sheet." },
          { p: "**Software only:** your time, and the cost of fixing a long stretch of unreviewed books. Owners often discover this when they try to raise money, sell, or hand a CPA a year of data that does not tie to the bank." },
          { p: "**In-house:** recruiting, training, backup coverage, and the management time to review the work. If your bookkeeper leaves, the documentation usually leaves too." },
          { p: "**Outsourced:** onboarding effort on your side and the risk of a firm that is slow to answer questions. The price of a cheap firm can be an expensive cleanup later, so check how the firm reviews its own work. Our [guide to choosing an outsourced bookkeeping firm](/guides/how-to-choose-an-outsourced-bookkeeping-firm) gives a checklist." },
        ],
      },
      {
        kind: "blocks",
        title: "What if you have more than one entity?",
        blocks: [
          { p: "Several entities change the math. Each one has its own bank accounts and books, and money moves between them. Software-only setups usually leave you consolidating in spreadsheets. A single in-house bookkeeper has to hold every entity's rules in their head. An outsourced firm can work if it handles intercompany activity and consolidation on purpose, not as an afterthought. We cover that in [multi-entity bookkeeping](/multi-entity)." },
        ],
      },
      {
        kind: "blocks",
        title: "How do you decide?",
        blocks: [
          { p: "Answer these five questions in order." },
          { ol: ["Does anyone outside the business rely on your monthly numbers? If yes, rule out software only unless someone qualified reviews it.", "Is there enough work to keep a person busy most weeks? If yes, consider an in-house hire. If no, outsource.", "Can you cover absences and turnover? If not, outsourcing removes that risk.", "Do you have more than one entity, payroll to oversee or reporting you cannot build alone? If yes, look at a managed finance service and not just a bookkeeper.", "Are the books behind or messy now? Fix that first, whatever you choose next."] },
          { p: "If you are comparing providers after this, start with our [list of AI bookkeeping firms and how they differ](/guides/ai-bookkeeping-firms), or see the full range of [Porter services](/services)." },
        ],
      },
      {
        kind: "blocks",
        title: "Where does Porter fit?",
        blocks: [
          { p: "Porter is not bookkeeping software. It is a finance team plus software, a managed finance service. Our team handles bookkeeping, accounts receivable and payable, oversees payroll, and prepares reporting, then hands clean year-end books to your CPA for taxes. It is built for owners who want the finance function handled without building a department." },
          { p: "If that sounds like your situation, the next step is a conversation about your books as they are today." },
        ],
      },
    ],
    faqs: [
      { q: "Is outsourced bookkeeping better than hiring a bookkeeper?", a: "It depends on volume and risk. A hire fits steady daily work and deep company context. Outsourcing fits owners who want a closed set of books on a predictable date and coverage for time off, without managing a hire." },
      { q: "Can accounting software replace a bookkeeper?", a: "Software can replace data entry and a lot of categorization. It cannot replace accountability for review, judgment calls or reconciling unusual transactions. If nobody qualified reviews the output each month, errors build up." },
      { q: "Is AI bookkeeping reliable enough to trust?", a: "AI is reliable on repeated patterns and less reliable on unusual transactions. Trust depends on the review process around it: who checks the output, how exceptions are flagged and who is accountable for corrections." },
      { q: "What is the difference between a bookkeeping firm and a managed finance service?", a: "A bookkeeping firm focuses on recording and reconciling transactions. A managed finance service, such as Porter, pairs a finance team with software and also covers areas like receivables, payables, payroll oversight and reporting." },
      { q: "When should a growing business move from software to a firm?", a: "Move when the books are behind, when lenders, investors or buyers need reliable numbers, when you add entities, or when nobody on your team has time to review the monthly close." },
    ],
    related: [{"href": "/compare/bench-alternatives", "label": "Bench alternatives"}, services, faqLink, booksCleanup, multiEntity, guide, aiBlog, monthEnd, aiGuide, chooseFirm],
  },
  {
    path: "/guides/outsourced-accounting-for-multi-entity-companies",
    label: "Outsourced accounting for multi-entity companies",
    title: "Outsourced Accounting for Multi-Entity Companies",
    description: "What to look for in outsourced accounting when you run several companies, and when a fractional CFO adds value on top of bookkeeping.",
    h1: "What should you look for in outsourced accounting for a multi-entity company?",
    lede: "Look for a provider that keeps separate books for each entity, records and reconciles money moving between them, produces a consolidated view with that activity removed, and gives you someone who can interpret the numbers. Bookkeeping covers the records. A fractional CFO or controller adds judgment, planning and accountability for the group result. Many multi-entity owners need both, in one place.",
    intro: ["Running several companies makes accounting harder in ways a single-business owner never sees. Each entity needs its own books, but you manage them as one group. Cash moves between them. Different people may have set them up. And the question you actually care about, how is the whole thing doing, has no home in any one file. This guide explains what outsourced accounting should do for a multi-entity business, how it differs from a fractional CFO, and how to choose. It is written by Porter (buildwithporter.com), a finance team plus software, so read it with that in mind. We keep the first half neutral.\n"],
    article: { author: "Michael Fajardo", jobTitle: "CEO", datePublished: BATCH_2_PUBLISH_DATE, byline: "By Michael Fajardo, The CFO Playbook" },
    sections: [
      {
        kind: "blocks",
        title: "What makes multi-entity accounting different?",
        blocks: [
          { p: "Three things." },
          { p: "**Each entity is its own set of books.** Legal separation means separate bank accounts, separate records and often separate tax filings." },
          { p: "**Money moves between entities.** Loans, shared expenses, management fees and transfers need to be recorded on both sides and reconciled. When they are not, group totals are overstated or the balances never agree." },
          { p: "**The group needs a combined picture.** Owners, lenders, investors and buyers want one set of numbers, with activity between entities removed. Our post on [consolidated financials across multiple LLCs](/blog/consolidated-financials-multiple-llcs) explains the mechanics." },
          { p: "A provider built for a single company can usually handle the first point and struggle with the second and third." },
        ],
      },
      {
        kind: "blocks",
        title: "What should outsourced accounting include for several entities?",
        blocks: [
          { p: "Use this list when you talk to providers." },
          { ol: ["**A separate close for every entity.** Each entity is reconciled and closed on a schedule, not once the largest one is finished.", "**A standard chart of accounts.** The same structure across entities so results can be compared and combined.", "**A written intercompany process.** How loans, shared costs and fees are recorded, and how both sides are reconciled each month.", "**Consolidated reporting.** A group Profit and Loss and Balance Sheet with intercompany activity removed, and the supporting detail by entity.", "**A clear owner for each entity.** Someone who knows which bank accounts, cards and payroll belong where.", "**A plan for new entities.** When you buy or form a company, there should be a repeatable way to bring it in. Our [checklist for the first weeks after an acquisition](/blog/finance-checklist-after-acquiring-a-business) shows what that involves."] },
          { p: "If you are comparing categories of provider, see our guide to [multi-entity accounting options](/compare/multi-entity-accounting)." },
        ],
      },
      {
        kind: "blocks",
        title: "Do you need a fractional CFO, a controller or a bookkeeper?",
        blocks: [
          { p: "They do different jobs, and in a multi-entity company the boundaries matter." },
          { ul: ["**Bookkeeper:** records and reconciles transactions so the books are accurate.", "**Controller:** owns the close, the controls and the accuracy of the group results.", "**Fractional CFO:** uses the numbers for decisions, such as cash planning, budgets, financing and how to allocate capital across the entities."] },
          { p: "Most multi-entity owners need the first two continuously and the third at intervals. The full breakdown, including when to hire each, is in our guide to [bookkeeper, controller and fractional CFO](/guides/fractional-cfo-vs-controller-vs-bookkeeper)." },
          { p: "The common mistake is buying a fractional CFO to fix books that are not reliable. A CFO working from unreconciled numbers produces confident answers to the wrong questions. Fix the foundation first, then add planning on top." },
        ],
      },
      {
        kind: "blocks",
        title: "When is a fractional CFO worth adding?",
        blocks: [
          { p: "A fractional CFO becomes useful when decisions, not records, are the constraint. Examples:" },
          { ul: ["You are choosing between funding growth from cash, debt or outside capital, and the answer differs by entity.", "A lender or investor wants a forecast, not just last month's results.", "You are deciding which entities to invest in, merge or sell.", "You manage a roll-up and need standard reporting across acquired companies. This is common in [search funds](/search-funds)."] },
          { p: "Ask any fractional CFO what they need from the books to do the job. A good one will ask about reconciliations and close timing before talking about strategy." },
        ],
      },
      {
        kind: "blocks",
        title: "How do you compare providers for multi-entity work?",
        blocks: [
          { p: "Ask each provider the same questions." },
          { ol: ["How many entities do you typically work with, and what is the largest structure you have supported? (Treat vague answers as a warning.)", "Walk me through how you record and reconcile a loan between two of my companies.", "What does the consolidated report look like? Can I see a sample with the intercompany lines removed?", "Who reviews the close for each entity, and who reviews the group result?", "What happens when I add an entity?", "What is out of scope, such as taxes, investment accounting or legal structuring?"] },
          { p: "Our broader [checklist for choosing an outsourced bookkeeping firm](/guides/how-to-choose-an-outsourced-bookkeeping-firm) covers the general questions." },
        ],
      },
      {
        kind: "blocks",
        title: "How does Porter work for multi-entity groups?",
        blocks: [
          { p: "Porter is a managed finance service, not bookkeeping software. A finance team works inside software built for the job. For multi-entity groups, our team keeps separate books for each entity, reconciles activity between them and produces a consolidated view. Our [multi-entity page](/multi-entity) has the overview." },
          { p: "We cover bookkeeping and accounting, accounts receivable and payable, payroll oversight and reporting. Taxes means year-end books handed to your CPA, and we work with your CPA, not instead of them. Porter works with more than 30 customers and is venture-capital backed." },
          { p: "Group structures differ, so how the entity map and group reports are set up is done per client, during onboarding." },
          { p: "If you only need one entity's books done, a simpler provider may be a better fit. If you are managing money, reporting and people across several companies, that is the situation we are built for." },
        ],
      },
    ],
    faqs: [
      { q: "What is outsourced accounting for multi-entity companies?", a: "It is a provider that keeps books for each of your companies, reconciles money moving between them and produces combined reports for the group. Good providers treat intercompany activity and consolidation as core work." },
      { q: "Do I need a fractional CFO for multiple entities?", a: "Not necessarily. Many owners need accurate books and a reliable close first. Add a fractional CFO when you face decisions on funding, budgeting, forecasting or capital allocation across the group." },
      { q: "How is a controller different from a bookkeeper?", a: "A bookkeeper records and reconciles transactions. A controller owns the close, the controls and the accuracy of the results, and reviews the bookkeeper's work. Multi-entity groups often need both roles covered." },
      { q: "How many entities can one outsourced provider handle?", a: "It depends on the provider and on how consistent your entities are. Ask for the largest structure they currently support and how they onboard a new entity, not just a headline number." },
      { q: "Does Porter work with multi-entity businesses?", a: "Yes. Porter keeps separate books for each entity, reconciles activity between them and produces a consolidated view. Setup of the entity map and group reports is done per client, and year-end books go to your CPA for taxes." },
    ],
    related: [multiEntity, searchFunds, familyOffices, services, faqLink, guide, consolidatedLlcs, afterAcquisition, consolidateQbo, multiEntityCompared, chooseFirm],
  },
];

// Reason: batch 2 guides (Michael's Docs, Dec 13) carry the CFO Playbook byline; earlier guides keep the role byline.
export function articleByline(article: NonNullable<TopicPage["article"]>): string {
  return article.byline ?? `By ${article.author}, ${article.jobTitle} of Porter`;
}

function absoluteLinks(text: string) {
  return text.replace(/\]\((\/[^)]+)\)/g, `](${ORIGIN}$1)`);
}

function tableMarkdown({ columns, rows }: { columns: string[]; rows: string[][] }): string[] {
  return [columns, columns.map(() => "---"), ...rows].map((cells) => `| ${cells.join(" | ")} |`);
}

export function sectionMarkdown(section: TopicSection): string[] {
  const lines: string[] = [];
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
      else if ("table" in block) lines.push(...tableMarkdown(block.table), "");
      else lines.push(...block.ol.map((item, index) => `${index + 1}. ${absoluteLinks(item)}`), "");
    }
  } else {
    lines.push(...tableMarkdown(section), "");
  }
  return lines;
}

export function topicMarkdownBody(page: TopicPage): string[] {
  const lines: string[] = [];
  if (page.article) lines.push(articleByline(page.article), "");
  lines.push(page.lede, "");
  for (const paragraph of page.intro ?? []) lines.push(absoluteLinks(paragraph), "");
  for (const section of page.sections) lines.push(...sectionMarkdown(section));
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
