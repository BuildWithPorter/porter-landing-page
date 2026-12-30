import { useEffect, useState, type FormEvent } from "react";
import { Seo } from "../components/Seo";
import {
  BOOKS_BEHIND_OPTIONS,
  BOOKS_CLEANUP_CHECKLIST,
  BOOKS_CLEANUP_CHECKLIST_FOOTER,
  BOOKS_CLEANUP_CHECKLIST_SUBTITLE,
  BOOKS_CLEANUP_CHECKLIST_TITLE,
} from "../content/booksCleanupChecklist";
import { BOOKS_CLEANUP_FAQS, BOOKS_CLEANUP_INTRO, BOOKS_CLEANUP_SECTIONS, BOOKS_CLEANUP_SERVICE_DESCRIPTION } from "../content/booksCleanupFaq";
import { WaitlistProvider } from "../components/WaitlistDialog";
import { Footer } from "../primitives/Footer";
import { Nav } from "../primitives/Nav";
import { ORGANIZATION_ID } from "../content/organization";
import { campaignAnalyticsProperties, captureCampaignConversionContext } from "../lib/campaignAttribution";
import { trackMarketingEvent } from "../lib/marketingAnalytics";
import { trackOpenAiLead } from "../lib/openaiPixel";
import { initializeBooksCleanupGoogleAds, trackBooksCleanupGoogleConversion } from "../lib/booksCleanupGoogleAds";
// Reason: Books Cleanup is the same campaign template as Sale-Ready. It reuses
// Sale-Ready's stylesheet so the two pages cannot drift visually, and adds only
// the few rules Sale-Ready has no equivalent for in BooksCleanup.css.
import "./SaleReady.css";
import "./BooksCleanup.css";

// Reason: offer separates this campaign from Sale-Ready in the shared Meta
// dataset, Google Ads account and PostHog project.
const OFFER = "books_cleanup";

function Checklist() {
  return (
    <div className="sale-ready-checklist-content">
      <h2>{BOOKS_CLEANUP_CHECKLIST_TITLE}</h2>
      <p className="sale-ready-checklist-sub">{BOOKS_CLEANUP_CHECKLIST_SUBTITLE}</p>
      <ol>{BOOKS_CLEANUP_CHECKLIST.map(([title, detail]) => <li key={title}><strong>{title}</strong>{detail && <> {detail}</>}</li>)}</ol>
      <p>{BOOKS_CLEANUP_CHECKLIST_FOOTER}</p>
    </div>
  );
}

// Matches the paragraph text in .books-cleanup-faq.
const LIST_STYLE = { margin: "0 0 10px", paddingLeft: 22, maxWidth: 760, fontSize: 17, lineHeight: 1.65, color: "#34453c" };

export function BooksCleanupPage() {
  useEffect(() => { initializeBooksCleanupGoogleAds(); }, []);

  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [business, setBusiness] = useState("");
  const [booksBehind, setBooksBehind] = useState("");
  // Reason: Keep one ID through retries so an ambiguous response cannot send
  // duplicate checklist and notification emails (Resend Idempotency-Key).
  const [submissionId] = useState(() => crypto.randomUUID());
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const [validationMessage, setValidationMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    // Reason: Every campaign lead question is required before email delivery or
    // conversion tracking; button-based choices need explicit state validation.
    if (!event.currentTarget.reportValidity()) return;
    if (!firstName.trim() || !email.trim() || !business.trim() || !booksBehind) {
      setValidationMessage("Please answer every question before submitting.");
      return;
    }
    setValidationMessage("");
    setStatus("sending");
    // Reason: Form conversions use the captured campaign tuple after internal
    // navigation has removed the original query string.
    const campaign = captureCampaignConversionContext();
    const payload = {
      submission_id: submissionId,
      first_name: firstName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      business: business.trim(),
      books_behind: booksBehind,
      page_url: window.location.href,
      ...campaign,
    };
    try {
      const response = await fetch("/api/books-cleanup", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (!response.ok) throw new Error("delivery_failed");
      // Reason: Lead fires only after the email provider accepts the checklist.
      // The browser and server share this ID for Meta deduplication.
      // Reason: Delivery tests still exercise the form, but the server decides
      // whether the address is eligible to count as an acquired prospect.
      const receipt = await response.json() as { conversion_eligible?: boolean; meta_delivery?: { status?: string } };
      if (receipt.conversion_eligible !== false) {
        window.fbq?.("track", "Lead", { offer: OFFER }, { eventID: `books_cleanup_lead_${submissionId}` });
        trackOpenAiLead(`books_cleanup_lead_${submissionId}`);
        trackBooksCleanupGoogleConversion("checklistSubmitted", submissionId);
      }
      // Reason: Attribution belongs with the completed lead, while the name and
      // email stay only in the private operator notification.
      trackMarketingEvent("books_cleanup_checklist_submitted", { offer: OFFER, submission_id: submissionId, is_test: receipt.conversion_eligible === false, meta_delivery_status: receipt.meta_delivery?.status || "not_reported", books_behind: booksBehind, ...campaignAnalyticsProperties(campaign) });
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return <WaitlistProvider>
    <Seo
      title="QuickBooks Online Cleanup and Catch-Up Bookkeeping | Porter"
      description="QuickBooks Online cleanup and catch-up bookkeeping from a finance team. Every account reconciled, categories fixed and missing months filled in, in less than 2 weeks."
      path="/books-cleanup"
      jsonLd={[
        {
          "@context": "https://schema.org",
          "@type": "Service",
          name: "QuickBooks Online cleanup and catch-up bookkeeping",
          serviceType: "Catch-up bookkeeping",
          url: "https://buildwithporter.com/books-cleanup",
          provider: { "@id": ORGANIZATION_ID },
          // areaServed omitted until Michael confirms the value.
          description: BOOKS_CLEANUP_SERVICE_DESCRIPTION,
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: BOOKS_CLEANUP_FAQS.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        },
      ]}
    />
    <main className="sale-ready books-cleanup">
      {/* Reason: the site header is fixed with light text, so it needs a dark band of its own height on this ivory page. */}
      <div style={{ height: "var(--nav-height)", background: "#101211" }}><Nav absoluteLinks /></div>
      <section className="sale-ready-hero">
        <div className="sale-ready-hero-inner">
          <h1>QuickBooks Online cleanup and <span style={{ whiteSpace: "nowrap" }}>catch-up</span> bookkeeping</h1>
          <p>Porter reconciles every bank and card account, fixes categories and fills in the missing months before year-end, then keeps your books current every month after.</p>
          <div className="sale-ready-actions"><a className="sale-ready-button" href="#checklist">Get the free checklist</a><a className="sale-ready-secondary" href="#what-we-do">See how we help</a></div>
        </div>
        <div className="sale-ready-hero-art" aria-hidden="true"><img src="/books-cleanup/yec-img-02.jpg" alt="" /></div>
      </section>
      <section className="sale-ready-form-section" id="checklist"><div className="sale-ready-container sale-ready-form-grid"><div><h2>{BOOKS_CLEANUP_CHECKLIST_TITLE}</h2><p>Eight things to have in order before your accountant asks for the books. Free, one page. Enter your name and email to get it.</p></div>{status === "sent" ? <div className="sale-ready-thanks" role="status"><p className="sale-ready-success">Your checklist is on its way to your inbox.</p><Checklist /><p>I’ll be in touch personally. We can arrange a call in my reply if it would help.</p></div> : <form onSubmit={submit}>
              <label>First name<input required value={firstName} onChange={e => setFirstName(e.target.value)} autoComplete="given-name" maxLength={120} /></label>
              <label>Email<input required type="email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" maxLength={320} /></label>
              <label>Business name or website<input required value={business} onChange={e => setBusiness(e.target.value)} autoComplete="organization" maxLength={200} /></label>
              <div className="sale-ready-extra">
                <div className="sale-ready-extra-fields"><fieldset className="sale-ready-choices" aria-required="true"><legend>How far behind are your books?</legend>{BOOKS_BEHIND_OPTIONS.map(value => <button key={value} type="button" aria-pressed={booksBehind === value} onClick={() => setBooksBehind(value)}>{value}</button>)}</fieldset></div>
              </div>
              <label>Phone (optional), so we can call instead of email<input type="tel" value={phone} onChange={e => setPhone(e.target.value)} autoComplete="tel" maxLength={40} /></label>
              <button className="sale-ready-button" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send me the checklist"}</button>
              {validationMessage && <p role="alert">{validationMessage}</p>}
              {status === "error" && <p role="alert">We couldn't send the checklist. Please try again.</p>}
              <small>No card, no login, no meeting required.</small>
            </form>}</div></section>
      <section className="sale-ready-story"><div className="sale-ready-container"><h2>Paying for bookkeeping isn't the same as having your books done.</h2><p>Most owners pay for bookkeeping and assume that means the books are done. Nobody checks until year-end, when the accountant asks for clean numbers and the gaps show up all at once. By then it's months of catch-up on a deadline.</p></div></section>
      <section className="sale-ready-work" id="what-we-do"><div className="sale-ready-container"><span className="sale-ready-eyebrow">What we do</span><div className="sale-ready-steps books-cleanup-steps"><article><span>01</span><h3>Catch up.</h3><p>Every bank and card account reconciled. Categories fixed. Missing months filled in. Nothing left in "uncategorized." Loans and equipment recorded properly.</p></article><article><span>02</span><h3>Keep it current.</h3><p>A monthly close, so the books never fall behind again and you start every month knowing where you stand.</p></article></div><div className="sale-ready-notes"><p><strong>How long it takes.</strong> Less than 2 weeks from the day we have access to your books and your documents, whether you're two months behind or several years. We tell you on the first call exactly what we need.</p><p><strong>What we don't do.</strong> We don't prepare tax returns, and we don't replace your accountant. We hand them books they can work from.</p><p><strong>Coming from QuickBooks Live?</strong> See how a finance team compares in <a href="https://buildwithporter.com/compare/quickbooks-live-alternative">QuickBooks Live alternative</a>.</p></div></div></section>
      <section className="books-cleanup-faq">
        <div className="sale-ready-container">
          <article><p>{BOOKS_CLEANUP_INTRO}</p></article>
          {BOOKS_CLEANUP_SECTIONS.map(({ title, blocks }) => (
            <article key={title}>
              <h2 style={{ fontSize: "clamp(28px,3vw,36px)", lineHeight: 1.15, margin: "0 0 10px" }}>{title}</h2>
              {blocks.map((block, index) => {
                if ("p" in block) return <p key={index}>{block.p}</p>;
                if ("ul" in block) return <ul key={index} style={{ ...LIST_STYLE, listStyle: "disc" }}>{block.ul.map((item) => <li key={item}>{item}</li>)}</ul>;
                if ("ol" in block) return <ol key={index} style={{ ...LIST_STYLE, listStyle: "decimal" }}>{block.ol.map((item) => <li key={item}>{item}</li>)}</ol>;
                return null;
              })}
            </article>
          ))}
        </div>
      </section>
      <section className="books-cleanup-faq" aria-labelledby="books-cleanup-faq-title">
        <div className="sale-ready-container">
          <h2 id="books-cleanup-faq-title">Common questions</h2>
          {BOOKS_CLEANUP_FAQS.map((item) => (
            <article key={item.q}>
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </article>
          ))}
        </div>
      </section>
      <footer className="sale-ready-footer"><div className="sale-ready-container"><h2>Get your books caught up before year-end.</h2><a className="sale-ready-button" href="#checklist">Get the free checklist</a></div>
        <nav className="books-cleanup-legal" aria-label="Related">
          <a href="https://buildwithporter.com/blog/how-to-catch-up-on-bookkeeping">How to catch up on bookkeeping</a>
          <a href="https://buildwithporter.com/services">What Porter does</a>
          <a href="https://buildwithporter.com/restaurants">Restaurants</a>
          <a href="https://buildwithporter.com/search-funds">Search funds, ETA &amp; PE</a>
        </nav>
      </footer>
    </main>
    <Footer homeOrigin="https://buildwithporter.com" />
  </WaitlistProvider>;
}
