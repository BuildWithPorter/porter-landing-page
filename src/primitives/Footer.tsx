import { TOPIC_PAGES } from "../content/topicPages";
import "./Footer.css";

export function Footer({ homeOrigin = "" }: { homeOrigin?: string } = {}) {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <img
            className="footer__logo"
            src="/porter-logo-dark.svg"
            alt="Porter"
          />
          <p className="footer__tagline">An entire finance team, at your fingertips.</p>
        </div>
        <div className="footer__cols">
          <div className="footer__col">
            <div className="footer__heading">Product</div>
            <a href={`${homeOrigin}/#pain`}>What we solve</a>
            <a href={`${homeOrigin}/#what`}>What Porter does</a>
            <a href={`${homeOrigin}/#software`}>Our software</a>
            <a href={`${homeOrigin}/whats-new`}>What's New</a>
            <a href={`${homeOrigin}/#why`}>Why Porter</a>
            <a href={`${homeOrigin}/slack`}>Porter for Slack</a>
            <a href={`${homeOrigin}/financial-health-audit`}>Financial health audit</a>
            {/* Reason: The homepage must expose the public API/developer surface so agents can discover it without search. */}
            <a href={`${homeOrigin}/developers`}>Developers</a>
          </div>
          <div className="footer__col">
            <div className="footer__heading">Company</div>
            <a href="https://app.buildwithporter.com">Client login</a>
            <a href={`${homeOrigin}/careers`}>Careers</a>
            <a href="mailto:support@buildwithporter.com">Contact</a>
            <a href={`${homeOrigin}/support`}>Support</a>
          </div>
          <div className="footer__col">
            <div className="footer__heading">Legal</div>
            <a href={`${homeOrigin}/privacy-policy`}>Privacy Policy</a>
            <a href={`${homeOrigin}/terms-of-service`}>Terms and Conditions</a>
            <a href={`${homeOrigin}/legal/subprocessors`}>Sub-processors</a>
            <a href={`${homeOrigin}/security`}>Security</a>
          </div>
          <div className="footer__col">
            <div className="footer__heading">Explore</div>
            {TOPIC_PAGES.map((page) => (
              <a key={page.path} href={page.path}>{page.label}</a>
            ))}
          </div>
        </div>
      </div>
      <div className="container footer__base">
        <span className="footer__base-left">© {new Date().getFullYear()} Porter Agents Inc.</span>
        <div className="footer__base-social">
          <a
            className="footer__social-link"
            href="https://www.linkedin.com/company/buildwithporter"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Porter on LinkedIn"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path fill="currentColor" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.063 2.063 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          </a>
          <a
            className="footer__social-link"
            href="https://www.instagram.com/buildwithporter/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Porter on Instagram"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path fill="currentColor" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
          </a>
          <a
            className="footer__social-link"
            href="https://www.facebook.com/profile.php?id=61591722001701"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Porter on Facebook"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path fill="currentColor" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          </a>
        </div>
        <a className="footer__base-right" href="mailto:support@buildwithporter.com">support@buildwithporter.com</a>
      </div>
    </footer>
  );
}
