import type { RouteRecord } from "vite-react-ssg";
import { Nav } from "./primitives/Nav";
import { Footer } from "./primitives/Footer";
import { WaitlistProvider } from "./components/WaitlistDialog";
import { Analytics } from "./components/Analytics";
import { Seo } from "./components/Seo";
import { HeroChart as Hero } from "./sections/HeroChart";
import { FinalCTA } from "./sections/FinalCTA";
import { PrivacyPolicy } from "./pages/PrivacyPolicy";
import { TermsOfService } from "./pages/TermsOfService";
import { SubProcessors } from "./pages/SubProcessors";
import { Security } from "./pages/Security";
import { RampApp } from "./pages/RampApp";
import { SlackApp } from "./pages/SlackApp";
import { Support } from "./pages/Support";
import { SmsConsent } from "./pages/SmsConsent";
import { Careers } from "./pages/Careers";
import { Deck } from "./pages/Deck";
import { Blog } from "./pages/Blog";
import { BlogPost } from "./pages/BlogPost";
import { FinancialHealthAudit } from "./pages/FinancialHealthAudit";
import { Developers } from "./pages/Developers";
import { SaleReadyPage } from "./pages/SaleReady";
import { BooksCleanupPage } from "./pages/BooksCleanup";
import { getAllPosts } from "./blog/posts";
import { IndustryPage } from "./pages/IndustryPage";
import { INDUSTRIES } from "./industries";
import { UseCasesPage, UseCasePage } from "./pages/UseCases";
import { USE_CASES } from "./content/useCases";
import { WhatsNewPage, WhatsNewReleasePage } from "./pages/WhatsNew";
import { RELEASES } from "./content/whatsNew";
import { ProblemsPage, ServicesPage, WhyPorterPage } from "./pages/SitePages";
import { RootPage } from "./pages/RootPage";
import { TOPIC_PAGES } from "./content/topicPages";
import { TOPIC_INDEXES } from "./content/topicIndexes";
import { TopicIndexPage } from "./pages/TopicIndex";
import { TopicPageView } from "./pages/TopicPage";

import { Challenges } from "./sections/Challenges";
import { WhatPorterDoes } from "./sections/WhatPorterDoes";
import { PorterIsSoftware } from "./sections/PorterIsSoftware";
import { ScalesWithYou } from "./sections/ScalesWithYou";
import { Faq } from "./sections/Faq";
import { useInitialHashLanding } from "./hooks/useInitialHashLanding";

function HomePage() {
  useInitialHashLanding();
  return (
    <WaitlistProvider>
      <Seo
        title="Porter | AI-Native Accounting: Finance Team and Modern Software"
        description="Porter is an AI-native accounting firm: a finance team plus modern accounting software. Our team handles bookkeeping, payables, receivables, payroll and reporting."
        path="/"
      />
      <Nav />
      <main>
        <Hero />
        <Challenges />
        <WhatPorterDoes />
        <PorterIsSoftware />
        <ScalesWithYou />
        <Faq />
        <div className="closing">
          <FinalCTA />
          <Footer />
        </div>
      </main>
    </WaitlistProvider>
  );
}

// Wrap every route with the shared <Analytics /> mount so it lives at the
// tree root regardless of which page is rendering.
function withAnalytics(children: React.ReactNode) {
  return (
    <>
      {children}
      <Analytics />
    </>
  );
}

export const routes: RouteRecord[] = [
  { path: "/", element: withAnalytics(<RootPage home={<HomePage />} />), entry: "src/App.tsx" },
  { path: "/what-we-solve", element: withAnalytics(<ProblemsPage />) },
  { path: "/services", element: withAnalytics(<ServicesPage />) },
  { path: "/why-porter", element: withAnalytics(<WhyPorterPage />) },
  { path: "/use-cases", element: withAnalytics(<UseCasesPage />) },
  { path: "/use-cases/:slug", element: withAnalytics(<UseCasePage />), getStaticPaths: () => USE_CASES.map(item => `/use-cases/${item.slug}`) },
  // Reason: product release notes live apart from the blog, one article per release.
  { path: "/whats-new", element: withAnalytics(<WhatsNewPage />) },
  { path: "/whats-new/:slug", element: withAnalytics(<WhatsNewReleasePage />), getStaticPaths: () => RELEASES.map(item => `/whats-new/${item.slug}`) },
  { path: "/blog", element: withAnalytics(<Blog />) },
  { path: "/financial-health-audit", element: withAnalytics(<FinancialHealthAudit />) },
  // Reason: audience pages, the multi-entity rewrite, the finance-role guide, and the FAQ hub share one template.
  ...TOPIC_PAGES.map((page) => ({
    path: page.path,
    element: withAnalytics(<TopicPageView page={page} />),
  })),
  ...TOPIC_INDEXES.map((index) => ({ path: index.path, element: withAnalytics(<TopicIndexPage index={index} />) })),
  // Reason: Sale preparation needs its own offer and checklist path so ad traffic
  // does not enter the generic demo funnel.
  { path: "/sale-ready", element: withAnalytics(<SaleReadyPage />) },
  // Reason: The year-end catch-up offer has its own checklist and booking path,
  // served at the root of books-cleanup.buildwithporter.com.
  { path: "/books-cleanup", element: withAnalytics(<BooksCleanupPage />) },
  {
    path: "/blog/:slug",
    element: withAnalytics(<BlogPost />),
    // Enumerate the exact slugs to prerender. `getAllPosts()` reads from
    // Vite's build-time import.meta.glob, so this list stays in sync with
    // src/blog/posts/*.md automatically.
    getStaticPaths: () => getAllPosts().map((p) => `/blog/${p.slug}`),
  },
  { path: "/careers", element: withAnalytics(<Careers />) },
  { path: "/ramp", element: withAnalytics(<RampApp />) },
  { path: "/slack", element: withAnalytics(<SlackApp />) },
  { path: "/support", element: withAnalytics(<Support />) },
  // Reason: Agents and search crawlers need a stable Porter-named developer portal instead of discovering API resources by inference.
  { path: "/developers", element: withAnalytics(<Developers />) },
  // Reason: Twilio A2P review requires a public proof URL for Porter's login-gated SMS opt-in flow.
  { path: "/sms-consent", element: withAnalytics(<SmsConsent />) },
  { path: "/security", element: withAnalytics(<Security />) },
  { path: "/privacy-policy", element: withAnalytics(<PrivacyPolicy />) },
  { path: "/terms-of-service", element: withAnalytics(<TermsOfService />) },
  { path: "/legal/subprocessors", element: withAnalytics(<SubProcessors />) },
  // /deck is an internal demo gallery (noindex meta set in Deck.tsx). We
  // still ship a static HTML for it so the URL is stable when shared.
  { path: "/deck", element: withAnalytics(<Deck />) },
  // Reason (POR-3087): one prerendered route per industry landing page, from the
  // single registry in src/industries. Subdomains are host rewrites in
  // vercel.json onto these same paths, not separate builds.
  ...INDUSTRIES.map((industry) => ({
    path: industry.path,
    element: withAnalytics(<IndustryPage industry={industry} />),
  })),
];

export default routes;
