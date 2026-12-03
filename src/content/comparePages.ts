import type { TopicPage } from "./topicPages";

// Reason: comparison pages name competitors, so they live outside TOPIC_PAGES,
// whose tests ban competitor names on audience pages. Copy is verbatim from
// Michael's approved Nov 30 drafts (06c and 08); tests/comparePages.test.tsx pins it.

const multiEntity = { href: "/multi-entity", label: "Multi-entity accounting" };
const searchFunds = { href: "/search-funds", label: "Search funds, ETA and PE roll-ups" };
const familyOffices = { href: "/family-offices", label: "Family offices" };
const services = { href: "/services", label: "What Porter does" };
const booksCleanup = { href: "/books-cleanup", label: "Books cleanup" };
const guide = { href: "/guides/fractional-cfo-vs-controller-vs-bookkeeper", label: "Fractional CFO vs controller vs bookkeeper" };
const faq = { href: "/faq", label: "Common questions" };

export const QUICKBOOKS_LIVE_PAGE: TopicPage = {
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
        { p: "According to Intuit, the full-service bookkeeping offer includes:" },
        { ul: [
          "Cleanup of existing books, then ongoing monthly categorization and reconciliation",
          "A dedicated bookkeeper, personalized setup, and detailed business reports, including profit and loss and balance sheet",
          "The benefits of Intuit Expert Assisted, including tax resource support, product support, and business and financial coaching on books, taxes, and cash flow",
          "Insights to support financial decisions",
        ] },
        { p: "Intuit says the service does not include:" },
        { ul: [
          "Sending invoices or paying bills",
          "Managing inventory, accounts receivable, or accounts payable",
          "Financial advisory services, or tax advice specific to your business",
          "Preparing or filing income or sales tax returns, or creating and sending 1099s",
          "Managing payroll (Intuit notes that QuickBooks Online offers payroll as a separate product)",
          "Training on how to use QuickBooks Online",
        ] },
        { p: "You still manage invoices, bills, inventory, accounts receivable, and accounts payable. Each month, you provide bank and transaction information and any established accounting policies. Intuit's bookkeepers can share general tax resources, but they cannot prepare or file taxes for you." },
      ],
    },
    {
      kind: "blocks",
      title: "What does a managed finance team like Porter cover?",
      blocks: [
        { p: "Porter is a finance team plus accounting software. The team handles the work across six connected areas:" },
        { ul: [
          "Bookkeeping and accounting, with current books, a monthly close, and financial reports you can use",
          "Accounts receivable: invoices sent, follow-up on money you are owed, and payments matched to invoices",
          "Accounts payable",
          "Payroll, including bonuses and commissions, and the ability to pay teams overseas",
          "Taxes: Porter prepares year-end books and hands them to your CPA, who prepares and files the returns. Porter does not replace your accountant or CPA.",
          "Financial planning and analysis",
        ] },
        { p: "You can ask questions about your books in the Porter app, in Slack, by text, or in ChatGPT or Claude. If you run more than one QuickBooks Online company, each company keeps its own books, and Porter rolls them into consolidated profit and loss and balance sheet reports. Matching activity between your companies is removed from the group report. Amounts that do not match stay visible for review." },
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
        { ol: [
          "Export or download your current financial statements, general ledger, and recent reconciliations from QuickBooks Online, and confirm you will keep access to the file.",
          "Tell Porter about your business, your current provider, and the software you use.",
          "The Porter team recommends a plan and a scope, then connects your systems.",
          "Porter catches up any months that are behind. Cleanup takes less than two weeks from the day Porter has access to your books and documents, whether you are two months behind or several years.",
          "From then on, the Porter team closes the books every month. You see current numbers and can ask questions in the Porter app, Slack, text, ChatGPT, or Claude.",
        ] },
        { p: "If you are currently in Intuit's cleanup phase, wait until you know which months are complete before the next provider takes over, so there is a clear handoff date." },
      ],
    },
  ],
  faqs: [
    { q: "What is QuickBooks Live called now?", a: "Intuit still uses QuickBooks Live in its help articles. The same full-service bookkeeping offer is also sold as Intuit Expert Full Service Bookkeeping, under the Intuit Experts family of services." },
    { q: "What does Intuit Expert Full Service Bookkeeping include?", a: "A dedicated bookkeeper cleans up your QuickBooks Online books, then categorizes transactions and reconciles accounts each month. The bookkeeper can close the books, prepare a trial balance, and provide profit and loss and balance sheet reports. Tax resource support and coaching benefits from Intuit Expert Assisted are included. Cleanup takes about 30 days from the time the bookkeeper has what they need." },
    { q: "What does Intuit Expert Full Service Bookkeeping not include?", a: "It does not include sending invoices, paying bills, managing inventory, accounts receivable, or accounts payable, managing payroll, financial advisory services, tax advice specific to your business, or preparing or filing tax returns or 1099s." },
    { q: "How is Porter different from QuickBooks Live?", a: "QuickBooks Live, or Intuit Expert Full Service Bookkeeping, is a bookkeeping add-on for QuickBooks Online. Porter is a finance team plus accounting software. In addition to bookkeeping and a monthly close, Porter can handle accounts receivable, accounts payable, payroll, taxes, and financial planning, and can consolidate more than one company." },
    { q: "Does Porter work with QuickBooks Online?", a: "Yes. Connect your QuickBooks Online account and Porter works alongside it, or move your books into Porter and use Porter as your accounting system." },
    { q: "How long does it take Porter to take over the books?", a: "Porter's cleanup work takes less than two weeks from the day it has access to your books and documents, whether you are two months behind or several years. After that, the team closes the books every month." },
    { q: "Can Porter consolidate multiple QuickBooks Online companies?", a: "Yes. Each company keeps its own books, and Porter rolls them into group profit and loss and balance sheet reports. Matching activity between your companies is removed. Unmatched amounts stay visible for review." },
    { q: "Will I lose my QuickBooks history if I switch?", a: "No. If you keep QuickBooks Online, your history stays in your file and Porter works alongside it. If you move your books into Porter, Porter brings over your past records and fills in any missing months before the monthly close starts." },
  ],
  related: [services, multiEntity, booksCleanup, guide, faq],
};

export const MULTI_ENTITY_COMPARE_PAGE: TopicPage = {
  path: "/compare/multi-entity-accounting",
  label: "Multi-entity accounting compared",
  title: "Multi-Entity Accounting Firms Compared | Porter",
  description: "Compare Porter with Saturn BPO, LedgerBPO, indinero, AccountingDepartment.com and Pilot on consolidation, QuickBooks Online, FP&A, AR/AP, payroll and tax.",
  h1: "Multi-entity accounting compared: Porter, Saturn BPO, LedgerBPO, indinero, AccountingDepartment.com and Pilot",
  lede: "Multi-entity accounting keeps a separate set of books for each company in a group and combines them into consolidated reports, with transactions between the companies removed so the group total reflects only business with outside parties. Porter, Saturn BPO, LedgerBPO, indinero, AccountingDepartment.com, and Pilot all offer some form of group reporting, but they differ in how consolidation works, which software they use, and how far the team goes beyond the books.",
  intro: [
    "This page compares those providers on scope, consolidation, QuickBooks Online support, financial planning and CFO coverage, accounts receivable and payable, payroll, tax, and best fit. It uses only what each provider states on its own public site. It does not include prices.",
  ],
  nextStep: "Tell us about the companies in your group and what you want handled.",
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
      columns: ["Criteria", "Porter", "Saturn BPO", "LedgerBPO", "indinero", "AccountingDepartment.com", "Pilot"],
      rows: [
        ["Scope", "A finance team plus accounting software covering bookkeeping and accounting, accounts receivable, accounts payable, payroll, taxes, and financial planning and analysis.", "Outsourced controllership and accounting: books and reconciliations, a controller-run month-end close, financial statements, internal controls, and AP, AR, and payroll oversight.", "Outsourced accounting with a named accountant, a backup, and a team lead, covering bookkeeping, invoicing and accounts receivable, accounts payable, the month-end close, and reporting, inside the client's software.", "Accounting, tax, payroll, and controller and CFO advisory on one team.", "Bookkeeping, accounting, controller services, and fractional CFO advisory from a dedicated team.", "Bookkeeping, tax, and advisory for startups and small businesses. Operations (bills, invoicing, and payroll) and CFO services are available in addition to bookkeeping."],
        ["Multi-entity consolidation", "Each company keeps its own books. Porter produces consolidated profit and loss and balance sheet reports. Matching intercompany activity is removed. Unmatched amounts stay visible for review.", "Synchronized close across entities, intercompany matched and eliminated, consolidated profit and loss and balance sheet, per-entity statements, and capital accounts per member. Public pages describe a fit for operators with 3 to 25 entities.", "Separate ledgers for each entity, intercompany balances reconciled to zero, elimination entries, entity-level profit and loss and balance sheet, plus a consolidated trial balance and group statements each month.", "Every entity uses the same chart of accounts, accounting basis, and monthly close, then rolls into a group view. Formal consolidated statements with intercompany eliminations are scoped at the start if needed. The default group view is described as the sum of the entities.", "Entity-level books rolled into consolidated financial statements. Intercompany activity is recorded, reconciled, and eliminated as part of every monthly close.", "Consolidation, including elimination of intercompany balances and transactions, is available when related entities are disclosed and consolidated statements are purchased. Pilot also offers consolidated reporting for US entities with foreign subsidiaries. Pilot does not support foreign entities as the client."],
        ["QuickBooks Online support", "Connect QuickBooks Online and have Porter work alongside it, or move the books into Porter and use Porter as the accounting system.", "Works in QuickBooks Online, Xero, or NetSuite, and can consolidate across different systems. No forced migration.", "Works in the client's QuickBooks Online, Xero, Sage Intacct, NetSuite, Zoho Books, and other systems. The client keeps the software.", "Works primarily with QuickBooks Online and NetSuite. Described as a companion to an existing QuickBooks Online account. The client keeps the file.", "Works in QuickBooks, including QuickBooks Online and Desktop, Sage Intacct, and NetSuite, including structures that span more than one system.", "All Pilot bookkeeping is done in QuickBooks Online. Pilot can migrate books from Xero to QuickBooks Online."],
        ["FP&A and CFO coverage", "Financial planning and analysis is one of six service areas. Porter is a finance team plus software, and many operators use it in place of hiring a finance department.", "Controller-reviewed statements, KPI commentary, and a weekly cash and AR pulse are included. Fractional CFO advisory is available when the client is ready, and is not included by default.", "Controller services, budgeting, cash flow forecasting, KPI dashboards, and investor reporting are offered. A named fractional CFO service is not stated publicly.", "Controller and CFO advisory are core offerings, including monthly advisor reviews, forecasting, and planning.", "Controller services and fractional CFO leadership are offered, including budgets, forecasts, cash planning, and board and investor reporting, typically in higher service tiers.", "Separate CFO services cover forecasts, pricing, headcount planning, board preparation, and fundraise or acquisition support."],
        ["AR / AP", "Porter sends invoices, follows up on money you are owed, and matches payments to invoices. Accounts payable is one of the six service areas.", "Full accounts payable, including bill intake, approvals, and vendor payments, and full accounts receivable, including invoicing, dunning, and collections.", "Invoicing, reminders, collections, and cash application, plus accounts payable bill capture and approvals. The client approves and releases every payment. LedgerBPO states it never moves money.", "AR and AP processing and reporting are listed as part of the outsourced accounting service. Bill pay is offered with Bill.com.", "Accounts payable and accounts receivable are part of core bookkeeping.", "Accounts payable and receivable are not included in bookkeeping by default. They can be added through Pilot Operations, which handles bills, invoicing, reminders, and payment matching. The client retains approval and payment release."],
        ["Payroll", "Porter oversees payroll, including bonuses and commissions, and can pay teams overseas.", "Payroll oversight through the client's provider (Gusto, Rippling, or ADP). Saturn also lists payroll administration as included.", "Payroll journals and statutory workpapers, including payroll split across entities when staff are shared. The client or their agent files.", "Payroll services and payroll support, including payments and tax filings, are offered.", "Payroll journal entries are part of core bookkeeping. Public pages list integrations with payroll providers. Running payroll as a payroll bureau is not stated publicly.", "Payroll can be added through Pilot Operations. A payroll specialist runs payroll from approved inputs and manages the pay calendar. This is not included in bookkeeping by default."],
        ["Tax", "Porter prepares year-end books and hands them to your CPA, who prepares and files the returns. Porter does not replace your accountant or CPA.", "Federal and state income tax returns are handled through a tax partner, or Saturn can feed books to the client's existing tax advisor. Sales tax is reconciled per entity; filing stays with the CPA or sales-tax professional.", "Year-end packages are prepared for the client's CPA. LedgerBPO does not sign returns.", "Business tax services include planning and filing.", "Does not prepare tax returns or provide tax advice. Coordinates with the client's CPA and provides supporting schedules. Sales and use tax and 1099 support are listed.", "Pilot Tax is a separate service and includes federal, state, and city income tax preparation and 1099-NEC e-filing. Bookkeeping includes a handoff to a tax firm of the client's choice. Pilot does not currently offer sales tax services and does not file personal income taxes."],
        ["Best fit", "Founders and operators who want their finances handled, including startups, service businesses, restaurants, studios, search fund and roll-up operators, family offices, and groups with more than one company.", "Growing operators, especially multi-LLC groups. Public pages describe a fit for operators with 3 to 25 entities, and for verticals such as ecommerce, agencies, SaaS, and insurance. The stated specialty is US and Canadian small businesses.", "Business owners, accounting firms that need white-label capacity, and healthcare or transportation operators, in the US, UK, Canada, and Australia. Multi-entity pages describe groups of about three to fifteen entities without an in-house controller.", "Companies from early stage through complex multi-entity operations, including owner-operated location groups and investor-backed portfolios.", "Businesses from under $1 million to $100 million or more in revenue, including funded startups, professional services, government contractors, manufacturers, and technology companies, especially multi-entity and multi-state groups that want controller and CFO oversight.", "Startups and small businesses, with a stated specialty in high-growth technology startups, ecommerce, professional services, and nonprofits. US entities only. Foreign entities are not supported."],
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
    { q: "What is multi-entity accounting?", a: "Multi-entity accounting keeps separate books for each legal company in a group and combines them into consolidated reports. Transactions between the companies are removed so the group total reflects only business with outside parties." },
    { q: "Which of these providers offer multi-entity consolidation?", a: "Porter, Saturn BPO, LedgerBPO, AccountingDepartment.com, and Pilot all describe consolidation with intercompany activity removed or eliminated, though Pilot does this when consolidated statements are purchased. indinero provides a consistent group view as the sum of the entities, and scopes formal consolidated statements with intercompany eliminations at the start if you need them." },
    { q: "Do I have to leave QuickBooks Online to get consolidated reports?", a: "No. Porter can connect each QuickBooks Online company and work alongside it, or you can move the books into Porter. Saturn BPO, LedgerBPO, indinero, and AccountingDepartment.com also work in QuickBooks Online. Pilot does its bookkeeping in QuickBooks Online." },
    { q: "How does Porter handle intercompany transactions?", a: "When both sides are mapped and the amounts match, Porter removes them from the consolidated report. Unmatched amounts stay visible for review." },
    { q: "How is indinero's group view different from formal consolidation?", a: "indinero's public multi-entity page says the group view adds up every entity on the same basis, so entities are comparable. If you need formal consolidated statements with intercompany eliminations, or more than one currency, indinero says it scopes that work with you at the start." },
    { q: "Can Pilot consolidate a US parent and a foreign subsidiary?", a: "Pilot says it can provide US entities that have foreign subsidiaries with consolidated reporting. It also says it does not currently support foreign entities as the client." },
    { q: "Is Porter software or a service?", a: "Both. Porter is a finance team that does the work, plus software you use to see the numbers and ask questions, in the Porter app, Slack, text, ChatGPT, or Claude." },
  ],
  related: [multiEntity, searchFunds, familyOffices, services, guide, faq],
};

export const COMPARE_PAGES: TopicPage[] = [QUICKBOOKS_LIVE_PAGE, MULTI_ENTITY_COMPARE_PAGE];

// Reason: verbatim from Michael's approved Nov 30 draft (SEO doc 14). datePublished is the
// preview date and must be set to the production publish date (handoff item 8).
export const AI_BOOKKEEPING_GUIDE: TopicPage = {
  path: "/guides/ai-bookkeeping-firms",
  label: "AI bookkeeping firms",
  title: "AI Bookkeeping Firms: How They Work and How to Choose | Porter",
  description: "What an AI bookkeeping firm is, the four kinds of providers, what AI does and what people still approve, and the questions to ask before you choose one.",
  h1: "AI bookkeeping firms: what they are, how they differ, and how to choose one",
  byline: "Michael Fajardo, CEO of Porter",
  article: { author: "Michael Fajardo", jobTitle: "CEO", datePublished: "2026-12-03" },
  lede: "An AI bookkeeping firm is a provider that uses AI to do part of the routine bookkeeping work, such as categorizing transactions, matching them to bank records and drafting reports, while people review the books, handle the judgment calls and answer for the result. The providers that use the label fall into four broad groups: AI accounting software you run yourself, software-led services with bookkeepers behind them, traditional firms that have added AI tools, and finance teams plus software that cover more than the books. The right one depends on how much of the work you want off your plate, how complex your business is, and who you want accountable when a number is wrong.",
  nextStep: "If you want finance handled rather than just recorded, tell us about your business.",
  sections: [
    {
      kind: "blocks",
      title: "What does \"AI bookkeeping\" actually mean?",
      blocks: [
        { p: "Bookkeeping is the record of every dollar that comes into and leaves a business: categorizing each transaction, reconciling bank and card accounts, recording bills and invoices, and closing the books each month so the reports are right." },
        { p: "AI is now good at the repetitive parts of that work:" },
        { points: [
          { lead: "Categorizing transactions", body: "based on the vendor, the amount, past patterns and the memo." },
          { lead: "Matching", body: "bank and card activity to bills, invoices and receipts." },
          { lead: "Reading documents", body: "such as receipts and invoices and pulling out the date, amount and vendor." },
          { lead: "Flagging anomalies,", body: "like a duplicate payment or a charge that does not fit the pattern." },
          { lead: "Answering questions", body: "about the books in plain language, such as \"what did we spend on software last quarter?\"" },
        ] },
        { p: "AI is not good at deciding, on its own, what an unusual transaction means for your business, how a loan or an owner contribution should be recorded, or whether a year-end number is ready for your CPA. Those calls need a person who knows the business and the accounting rules. That is why most providers that call themselves AI bookkeeping firms still put people in the loop. The difference between them is how much of the work the people do, and how much is left to you." },
      ],
    },
    {
      kind: "blocks",
      title: "The four kinds of AI bookkeeping providers",
      blocks: [
        { points: [
          { lead: "1. AI accounting software you run yourself", body: "These are accounting platforms with AI built into the ledger. The software categorizes transactions, reconciles accounts and builds reports, and you or someone on your team reviews and fixes what it gets wrong. Some offer optional help from an accountant. Fits best when you are comfortable reviewing your own books, your business is simple, and you want the lowest ongoing cost and full control. Ask about what happens when the AI is unsure, who reviews the month-end close, and whether a person is available when you need one." },
          { lead: "2. Software-led bookkeeping services", body: "These providers pair their own software, or a platform such as QuickBooks Online, with a bookkeeper or a team of bookkeepers. AI does the first pass on categorization and reconciliation, and bookkeepers review, close the month and send reports. Scope is usually the books themselves: categorization, reconciliation and monthly financial statements, sometimes with tax preparation or CFO help as add-ons. Fits best when you want your books done for you each month and your needs are mostly bookkeeping. Ask about whether you have a named bookkeeper, how fast they respond, what is included versus extra, and whether they work in your existing accounting file." },
          { lead: "3. Traditional accounting firms that use AI tools", body: "Many CPA and bookkeeping firms now use AI tools internally to speed up categorization, document handling and review. The client relationship works the way it always has: an accountant or bookkeeper you know, often with tax preparation and advisory work in the same firm. Fits best when you want a local or long-standing relationship and in-house tax work. Ask about how often the books are updated, how you see current numbers between meetings, and which tasks are done by AI versus staff." },
          { lead: "4. Finance teams plus software", body: "A fourth group goes beyond the books. A dedicated team handles bookkeeping and accounting along with the work around it, such as sending invoices and following up on payments, paying bills, overseeing payroll, preparing year-end books for your CPA, and planning and forecasting. Software with AI built in lets you see current numbers and ask questions, and the team does and approves the work. Fits best when you want finance handled, not just recorded, or when your business has more than one company, more than one location, or a lender or investor who wants regular reporting. Ask about exactly which tasks the team owns, who approves payments, and how the software and the people fit together." },
        ] },
      ],
    },
    {
      kind: "blocks",
      title: "How to choose between them",
      blocks: [
        { p: "Start with three questions:" },
        { ol: [
          "How much of the work do you want to stop doing? If you only want the books categorized and reconciled, a software tool or a bookkeeping service may be enough. If you also want invoices sent, bills paid and payroll overseen, look at providers that cover those areas.",
          "How complex is your business? Several companies or locations, intercompany transactions, inventory, accrual accounting or investor reporting all need more judgment than a simple single-entity business.",
          "Who is accountable when something is wrong? With software you run yourself, you are. With a service, ask who reviews the books before they reach you and how errors are handled.",
        ] },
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
    { q: "What is an AI bookkeeping firm?", a: "A provider that uses AI for routine bookkeeping work, such as categorizing and matching transactions and drafting reports, while people review the books and handle judgment calls." },
    { q: "Is AI bookkeeping accurate?", a: "AI is accurate on repetitive, well-patterned transactions and less reliable on unusual ones. Accuracy depends on whether a person reviews the books before they are closed and reported." },
    { q: "Will AI replace my bookkeeper or accountant?", a: "AI replaces much of the data entry, not the judgment. Most AI bookkeeping firms still use bookkeepers or accountants to review the work, and your CPA still prepares your tax returns." },
    { q: "What is the difference between AI accounting software and an AI bookkeeping service?", a: "With software, you or your team review and correct the books. With a service, a provider's bookkeepers or finance team do that work for you." },
    { q: "Do AI bookkeeping firms work with QuickBooks Online?", a: "Many do. Some work inside your existing QuickBooks Online file, and others move your books to their own platform. Ask what happens to your data if you leave." },
    { q: "Can an AI bookkeeping firm handle more than one company?", a: "Some can. Look for separate books per company, consolidated reports, and removal of transactions between your own companies." },
    { q: "Is Porter an AI bookkeeping firm?", a: "Porter is a finance team plus software that uses AI. The team handles bookkeeping and accounting, accounts receivable, accounts payable, payroll, taxes, and financial planning and analysis, and people on the team do and approve the work." },
    { q: "How do I choose an AI bookkeeping firm?", a: "Decide how much work you want off your plate, how complex your business is, and who should be accountable for the numbers. Then ask each provider which work AI does and which work people review." },
  ],
  related: [
    { href: "/blog/what-does-ai-bookkeeping-actually-mean", label: "What does \"AI bookkeeping\" actually mean?" },
    guide,
    { href: "/blog/how-to-switch-bookkeepers", label: "How to switch bookkeepers" },
    multiEntity,
    services,
  ],
};

COMPARE_PAGES.push(AI_BOOKKEEPING_GUIDE);
