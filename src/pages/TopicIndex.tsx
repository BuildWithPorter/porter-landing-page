import { WaitlistProvider } from "../components/WaitlistDialog";
import { Seo } from "../components/Seo";
import type { TopicIndex } from "../content/topicIndexes";
import { TOPIC_PAGES } from "../content/topicPages";
import { Footer } from "../primitives/Footer";
import { Nav } from "../primitives/Nav";
import { SectionTitle } from "../primitives/SectionTitle";
import "./SitePages.css";
import "./TopicPage.css";

export function TopicIndexPage({ index }: { index: TopicIndex }) {
  const pages = TOPIC_PAGES.filter((page) => page.path.startsWith(`${index.path}/`));
  return (
    <WaitlistProvider>
      <Seo title={index.title} description={index.description} path={index.path} />
      <Nav />
      <main className="site-page topic-page">
        <header className="container site-page__intro">
          <SectionTitle as="h1" scrub={false} text={index.h1} />
          <p>{index.description}</p>
        </header>
        <section className="container topic-page__section">
          <ul className="topic-page__list">
            {pages.map((page) => (
              <li key={page.path}><a href={page.path}>{page.h1}</a>: {page.description}</li>
            ))}
          </ul>
        </section>
        <Footer />
      </main>
    </WaitlistProvider>
  );
}
