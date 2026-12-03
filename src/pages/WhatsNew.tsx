import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { Nav } from "../primitives/Nav";
import { Footer } from "../primitives/Footer";
import { Pill } from "../primitives/Pill";
import { MicroLabel } from "../primitives/MicroLabel";
import { SectionTitle } from "../primitives/SectionTitle";
import { Reveal } from "../primitives/Reveal";
import { WaitlistProvider, useWaitlist } from "../components/WaitlistDialog";
import { Seo } from "../components/Seo";
import { RELEASES, formatReleaseDate, releaseBySlug, type Release } from "../content/whatsNew";
import { USE_CASES } from "../content/useCases";
import { trackMarketingEvent } from "../lib/marketingAnalytics";
import "./WhatsNew.css";

const ORIGIN = "https://buildwithporter.com";
const DESCRIPTION = "New in Porter: product releases, what each one does, and how it helps you run your finances.";

export function WhatsNewPage() {
  return (
    <WaitlistProvider>
      <Seo title="What's New in Porter" description={DESCRIPTION} path="/whats-new" />
      <Nav />
      <main className="whats-new">
        <section className="whats-new__hero container">
          <Reveal>
            <MicroLabel>Product releases</MicroLabel>
            <SectionTitle as="h1" scrub={false} text="What's New." className="whats-new__title" />
            <p className="whats-new__intro">What we've added to Porter, and what it helps you do.</p>
          </Reveal>
        </section>
        <section className="whats-new__list container">
          <ul className="whats-new__releases">
            {RELEASES.map(release => (
              <li key={release.slug} className="whats-new__release">
                <a className="whats-new__release-link" href={`/whats-new/${release.slug}`}>
                  <div className="whats-new__thumb"><img src={release.video.poster} alt="" loading="lazy" /><span className="whats-new__play" aria-hidden="true">▶</span></div>
                  <div className="whats-new__release-body">
                    <div className="whats-new__meta"><MicroLabel as="span">{release.label}</MicroLabel><time dateTime={release.date}>{formatReleaseDate(release.date)}</time></div>
                    <h2 className="whats-new__release-title">{release.title}</h2>
                    <p className="whats-new__release-dek">{release.dek}</p>
                    <span className="whats-new__cta">Watch and read →</span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </WaitlistProvider>
  );
}

export function WhatsNewReleasePage() {
  const { slug } = useParams();
  return <WaitlistProvider><ReleaseDetail key={slug} release={releaseBySlug(slug)} /></WaitlistProvider>;
}

function ReleaseDetail({ release }: { release?: Release }) {
  const { open } = useWaitlist();
  useEffect(() => {
    if (release) trackMarketingEvent("whats_new_view", { slug: release.slug });
  }, [release]);
  if (!release) {
    return <><Seo title="Release not found | Porter" description={DESCRIPTION} robots="noindex" /><Nav /><main className="whats-new-post container"><h1>That release wasn't found.</h1><Link to="/whats-new">See everything new in Porter</Link></main></>;
  }
  const url = `${ORIGIN}/whats-new/${release.slug}`;
  const demo = USE_CASES.find(item => item.slug === release.useCaseSlug);
  return (
    <>
      <Seo
        title={`${release.title} | What's New in Porter`}
        description={release.dek}
        path={`/whats-new/${release.slug}`}
        image={`${ORIGIN}${release.video.poster}`}
        jsonLd={[
          { "@context": "https://schema.org", "@type": "Article", headline: release.title, description: release.dek, datePublished: release.date, dateModified: release.date, image: `${ORIGIN}${release.video.poster}`, mainEntityOfPage: url, publisher: { "@id": `${ORIGIN}/#organization` } },
          { "@context": "https://schema.org", "@type": "VideoObject", name: release.title, description: release.dek, thumbnailUrl: `${ORIGIN}${release.video.poster}`, contentUrl: `${ORIGIN}${release.video.mp4}`, uploadDate: `${release.date}T00:00:00-05:00`, duration: `PT${release.video.durationSeconds}S` },
          { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Porter", item: `${ORIGIN}/` }, { "@type": "ListItem", position: 2, name: "What's New", item: `${ORIGIN}/whats-new` }, { "@type": "ListItem", position: 3, name: release.title, item: url }] },
        ]}
      />
      <Nav />
      <main className="whats-new-post">
        <article className="container">
          <Link className="whats-new-post__back" to="/whats-new">← What's New</Link>
          <header className="whats-new-post__header">
            <div className="whats-new__meta"><MicroLabel as="span">{release.label}</MicroLabel><time dateTime={release.date}>{formatReleaseDate(release.date)}</time></div>
            <SectionTitle as="h1" scrub={false} text={release.title} className="whats-new-post__title" />
            <p className="whats-new-post__dek">{release.dek}</p>
          </header>
          <figure className="whats-new-post__video">
            <video
              controls
              playsInline
              preload="none"
              poster={release.video.poster}
              width={release.video.width}
              height={release.video.height}
              onPlay={() => trackMarketingEvent("whats_new_video_play", { slug: release.slug })}
            >
              <source src={release.video.mp4} type="video/mp4" />
              <track kind="captions" src={release.video.captions} srcLang="en" label="English" default />
            </video>
            <figcaption>Shown on a demo company with illustrative data.</figcaption>
          </figure>
          <div className="whats-new-post__body">
            {release.sections.map(section => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs?.map(text => <p key={text}>{text}</p>)}
                {section.items && <ul>{section.items.map(text => <li key={text}>{text}</li>)}</ul>}
              </section>
            ))}
            <div className="whats-new-post__actions">
              <Pill onClick={() => { trackMarketingEvent("whats_new_cta_click", { slug: release.slug }); open(); }}>Talk to Porter <span aria-hidden="true">↗</span></Pill>
              {demo && <Link className="whats-new-post__demo" to={`/use-cases/${demo.slug}`}>See the demonstration ↗</Link>}
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
