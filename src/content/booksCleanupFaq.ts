import type { TopicBlock } from "./topicPages.js";

// Visible answers and FAQPage JSON-LD use the same strings.
export const BOOKS_CLEANUP_FAQS = [
  {
    q: "How long does a books cleanup take?",
    a: "Less than 2 weeks from the day Porter has access to your books and documents, whether you are two months behind or several years. We tell you on the first call exactly what we need.",
  },
  {
    q: "What does the cleanup include?",
    a: "Every bank and card account reconciled, categories fixed, missing months filled in, nothing left in uncategorized, and loans and equipment recorded properly. Then a monthly close keeps the books current.",
  },
  {
    q: "Does Porter prepare my tax return?",
    a: "Not as part of books cleanup. Porter does not replace your accountant. We hand them books they can work from.",
  },
  {
    q: "What is QuickBooks Online cleanup?",
    a: "QuickBooks Online cleanup is the work of correcting books that are inaccurate or incomplete, including reconciling accounts, fixing categories, clearing stale items and closing missing months.",
  },
  {
    q: "How long does a QuickBooks Online cleanup take with Porter?",
    a: "Less than 2 weeks from the day Porter has access to your books and documents, whether you are two months behind or several years.",
  },
  {
    q: "Can Porter catch up books that are more than a year behind?",
    a: "Yes. Porter catches up books whether you are two months behind or several years.",
  },
  {
    q: "Do I have to stay on QuickBooks Online?",
    a: "No. Porter can work alongside your QuickBooks Online account, or your books can move into Porter.",
  },
  {
    q: "Does Porter prepare my tax return after the cleanup?",
    a: "No. Porter prepares year-end books and hands them to your CPA, who prepares and files the returns.",
  },
] as const;

export const BOOKS_CLEANUP_SERVICE_DESCRIPTION =
  "Porter reconciles every bank and card account, fixes categories and fills in missing months, usually in less than 2 weeks from access, then keeps the books current with a monthly close.";

// Sections added below the campaign content.
export const BOOKS_CLEANUP_INTRO = "QuickBooks Online cleanup and catch-up bookkeeping means bringing books that are behind or inaccurate up to date: reconciling every bank and card account, fixing miscategorized transactions, clearing stale bills and invoices, and closing each missing month in order. Porter does this cleanup in less than 2 weeks from the day it has access to your books and documents, whether you are two months behind or several years, and then keeps your books current every month.";
export const BOOKS_CLEANUP_SECTIONS: { title: string; blocks: TopicBlock[] }[] = [
  {"title": "What is the difference between cleanup and catch-up bookkeeping?", "blocks": [{"ul": ["Catch-up bookkeeping records and reconciles months that were never done.", "Cleanup fixes months that were done but done wrong, such as miscategorized transactions, duplicate entries or accounts that never reconciled.", "Many businesses need both: missing months, and errors in the months that exist."]}]},
  {"title": "What does a QuickBooks Online cleanup include?", "blocks": [{"ul": ["Every bank and credit card account reconciled to statements.", "Categories fixed and nothing left in \"uncategorized\".", "Missing months filled in and closed in order.", "Stale unpaid bills and invoices reviewed and cleared.", "Loans, equipment and other balance sheet items recorded properly.", "Balances checked against prior tax returns where available.", "A clean set of reports your CPA can work from."]}]},
  {"title": "Signs your QuickBooks Online books need a cleanup", "blocks": [{"ul": ["Bank or card balances in QuickBooks do not match your statements.", "There are large amounts in uncategorized income or expenses.", "Months have not been reconciled for a long time.", "Old bills or invoices still show as unpaid.", "Your CPA asks for corrections every year.", "You do not trust the profit or cash numbers you see."]}]},
  {"title": "How Porter's cleanup works", "blocks": [{"ol": ["Tell us how far behind your books are and what software you use.", "Give Porter access to your QuickBooks Online account and the documents we list on the first call.", "Porter reconciles every account, fixes categories and fills in missing months.", "You receive clean reports and a summary of what was fixed.", "Porter keeps the books current with a monthly close, so they do not fall behind again."]}, {"p": "If you used QuickBooks Desktop, Porter can convert the file to QuickBooks Online and then bring it into Porter."}]},
  {"title": "What happens after the cleanup?", "blocks": [{"p": "Porter keeps your books current every month. The same finance team can also handle receivables, payables, payroll oversight, year-end books for your CPA, and planning. You can ask questions about your books in the Porter app, by text, in Slack, or in ChatGPT or Claude."}]},
];
