import type { TopicSection } from "./topicPages.js";

// Reason: each service owns its selector label and illustration, instead of
// WhatPorterDoes keeping parallel arrays matched to SERVICES by position.
export const SERVICES = [
  { title: "Bookkeeping & accounting", short: "Bookkeeping", body: "Current books, a clean monthly close, and financial reports you can use.", art: { name: "service-1", alt: "Bank activity is matched to corresponding records in the books." } },
  { title: "Accounts receivable", short: "Receivables", body: "We send invoices, follow up and match payments, so your work turns into cash.", art: { name: "service-2", alt: "Completed work moves to an invoice, then a matched payment." } },
  { title: "Accounts payable", short: "Payables", body: "Bills organized. Payments scheduled. You stay in control of what gets paid.", art: { name: "service-3", alt: "A vendor payment is scheduled on a calendar after approval." } },
  { title: "Payroll", short: "Payroll", body: "We handle payroll and keep every payment connected to your books.", art: { name: "service-4", alt: "Gross pay is split into net pay and withholding, connected to the books." } },
  { title: "Taxes", short: "Taxes", body: "Tax preparation and filing coordinated, with the supporting records in order.", art: { name: "service-5", alt: "Closed books and organized records move through tax review and filing." } },
  { title: "Financial planning & analysis", short: "FP&A", body: "Budgets, cash forecasts and financial models to help you plan your next move.", art: { name: "service-6", alt: "Two forecasts compare cash under the current plan and a hiring scenario." } },
];
export const SITE_PAGES = {
  "/what-we-solve": { label: "What we solve", title: "Finance should do more for your business.", description: "For startups and small businesses, finance can feel like another chore: reports without guidance, providers who don’t know the business, and work that still falls to the owner." },
  "/services": { label: "What Porter does", title: "Your finance team. The work, handled.", description: "Outsourced bookkeeping and accounting services from a finance team plus modern accounting software: monthly close, receivables, payables, payroll oversight and planning." },
  "/use-cases": { label: "Our software", title: "Your numbers. Within reach.", description: "Explore Porter's modern accounting software through 20 product demonstrations. Ask questions, manage cash, and work with your books in Porter, ChatGPT, Claude or Slack." },
  "/why-porter": { label: "Why Porter", title: "A finance team that grows with you.", description: "See how Porter scales from your first transaction to a full finance function. Explore customer stories across startups, home services, professional services and company groups." },
};
export const SITE_LINKS = Object.entries(SITE_PAGES).map(([href,page]) => ({href,label:page.label}));

// Visible copy block and FAQ on /services; the FAQPage JSON-LD uses the same items.
export const SERVICES_SECTION: TopicSection = {
  "kind": "blocks",
  "title": "Outsourced bookkeeping and accounting services for small businesses",
  "blocks": [
    {
      "p": "Outsourced bookkeeping and accounting services hand the books, and often more of the finance work, to an outside team. Porter is an outsourced finance team plus modern accounting software for startups and small businesses. The team keeps your books, closes them every month, and can also handle receivables, payables, payroll oversight, year-end books for your CPA, and financial planning and analysis."
    },
    {
      "p": "**What the team handles**"
    },
    {
      "ul": [
        "Bookkeeping and accounting, with a monthly close.",
        "Accounts receivable: invoices, follow-up on money you are owed, and payment matching.",
        "Accounts payable.",
        "Payroll oversight.",
        "Taxes: year-end books handed to your CPA.",
        "Financial planning and analysis."
      ]
    },
    {
      "p": "**Who we work with** Owner-operators, startups, multi-entity companies, restaurants, family offices, search funds and PE roll-ups, and executive recruiting firms."
    },
    {
      "p": "**QuickBooks Online** Connect your existing QuickBooks Online account and have Porter work alongside it, or move your books into Porter."
    }
  ]
};
export const SERVICES_FAQS = [
  {"q": "What does an outsourced bookkeeping service include?", "a": "At minimum, categorizing transactions, reconciling accounts and monthly reports. Porter also offers receivables, payables, payroll oversight, year-end books for your CPA and planning from the same team."},
  {"q": "Does Porter work with QuickBooks Online?", "a": "Yes. Porter can work alongside your QuickBooks Online account, or your books can move into Porter."},
  {"q": "Can Porter catch up books that are behind?", "a": "Yes. Cleanup takes less than 2 weeks from the day Porter has access to your books and documents."},
  {"q": "Does Porter replace my CPA?", "a": "No. Porter prepares year-end books and hands them to your CPA."},
];
