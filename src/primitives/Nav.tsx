import { useEffect, useRef, useState } from "react";
import { Pill } from "./Pill";
import { useWaitlist } from "../components/WaitlistDialog";
import { useLocation } from "react-router-dom";
import { isMultiEntityHost } from "../industries";
import "./Nav.css";

const HOME_LINKS = [
  { href: "/#pain", label: "What we solve", page: "/what-we-solve" },
  { href: "/#what", label: "What Porter does", page: "/services" },
  { href: "/#software", label: "Our software", page: "/use-cases" },
  { href: "/#why", label: "Why Porter", page: "/why-porter" },
  { href: "/whats-new", label: "What's New", page: "/whats-new" },
];

const RESOURCES = [
  { title: "Reading", links: [
    ["/blog", "Blog"], ["/guides", "Guides"],
    ["/compare", "Comparisons"], ["/faq", "Common questions"],
  ] },
  { title: "Featured examples", links: [
    ["/search-funds", "Search funds, ETA & PE"],
    ["/family-offices", "Family offices"],
    ["/restaurants", "Restaurants"],
    ["/multi-entity", "Multi-entity businesses"],
  ] },
];

// Reason: absoluteLinks serves campaign hosts, where relative paths do not reach the main site.
export function Nav({ multiEntity = false, absoluteLinks = multiEntity }: { multiEntity?: boolean; absoluteLinks?: boolean } = {}) {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [section, setSection] = useState("");
  const [expanded, setExpanded] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const navigation = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!expanded) return;
    const dismiss = (event: Event) => {
      if (!navigation.current?.contains(event.target as Node)) setExpanded(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setExpanded(false);
        trigger.current?.focus();
      }
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [expanded]);
  const { open } = useWaitlist();

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
      if (pathname !== "/") return;
      const offset = Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--nav-height")) + 40;
      const current = HOME_LINKS.filter(l => l.href.includes("#")).filter(l => {
        const target = document.getElementById(l.href.split("#")[1]);
        return target && target.getBoundingClientRect().top <= offset;
      }).at(-1);
      setSection(current?.href ?? "");
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(frame); };
  }, [pathname]);

  return (
    <header className={`nav ${scrolled ? "is-scrolled" : ""}`}>
      <div className="nav__inner container">
        <div className="nav__left">
          <a className="nav__brand" href={absoluteLinks ? "https://buildwithporter.com/" : "/"} aria-label="Porter home">
            <img src="/porter-icon.svg" alt="Porter" />
          </a>
          <nav className="nav__primary" aria-label="Primary" ref={navigation}>
            <div className="nav__links">
              {HOME_LINKS.map((l) => (
                // Reason: The campaign host does not contain the homepage's
                // section IDs. Its navigation must reach the actual main site.
                <a key={l.href} onClick={() => setExpanded(false)} onFocus={() => setExpanded(false)} className="nav__link" href={absoluteLinks ? `https://buildwithporter.com${l.page}` : l.href} aria-current={absoluteLinks ? undefined : pathname === "/" ? (section === l.href ? "location" : undefined) : (pathname === l.page || pathname.startsWith(l.page + "/") ? "page" : undefined)}>{l.label}</a>
              ))}
              <button type="button" ref={trigger} className="nav__link nav__resources"
                aria-expanded={expanded} aria-controls="resource-links"
                onClick={() => setExpanded(value => !value)}>
                Resources
              </button>
            </div>
            <div className="nav__index" id="resource-links" hidden={!expanded}>
              {RESOURCES.map(group => (
                <div key={group.title}>
                  <h2>{group.title}</h2>
                  {group.links.map(([path, label]) => (
                    <a key={path} href={absoluteLinks ? `https://buildwithporter.com${path}` : path}
                      aria-current={!absoluteLinks && pathname === path ? "page" : undefined}
                      onClick={() => setExpanded(false)}>{label}</a>
                  ))}
                </div>
              ))}
            </div>
          </nav>
        </div>
        <div className="nav__cta">
          {/* Reason: existing clients arriving from search had no way into the app from the site (client feedback 2026-12-11). */}
          <Pill variant="secondary" href="https://app.buildwithporter.com">Log in</Pill>
          <Pill
            variant="primary"
            onClick={() => {
              const recommendation = multiEntity || isMultiEntityHost(window.location.hostname);
              open({ multiEntity: recommendation, ...(recommendation ? { action: "book_demo" as const } : {}) });
            }}
          >
            {multiEntity ? "Get a recommendation" : "Book a call"}
          </Pill>
        </div>
      </div>
    </header>
  );
}
