// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { RELEASES } from "../src/content/whatsNew";
import { USE_CASES } from "../src/content/useCases";
import { WhatsNewPage, WhatsNewReleasePage } from "../src/pages/WhatsNew";
import { markdownDocument } from "../api/markdown";

vi.mock("vite-react-ssg", () => ({ Head: ({ children }: { children: React.ReactNode }) => <>{children}</> }));
vi.mock("../src/lib/marketingAnalytics", () => ({ trackMarketingEvent: vi.fn() }));
vi.mock("../src/components/WaitlistDialog", () => ({ WaitlistProvider: ({ children }: { children: React.ReactNode }) => <>{children}</>, useWaitlist: () => ({ open: vi.fn() }) }));
vi.stubGlobal("IntersectionObserver", class { observe() {} disconnect() {} unobserve() {} });
vi.stubGlobal("matchMedia", vi.fn(() => ({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() })));
afterEach(() => cleanup());
const read = (path: string) => readFileSync(resolve(process.cwd(), path), "utf8");

describe("What's New", () => {
  it("lists every release, newest first, linking to its article", () => {
    render(<MemoryRouter><WhatsNewPage /></MemoryRouter>);
    const titles = screen.getAllByRole("heading", { level: 2 }).map(el => el.textContent);
    expect(titles).toEqual(RELEASES.map(item => item.title));
    expect([...RELEASES].sort((a, b) => b.date.localeCompare(a.date)).map(item => item.slug)).toEqual(RELEASES.map(item => item.slug));
    expect(document.querySelector(`a[href="/whats-new/${RELEASES[0].slug}"]`)).toBeTruthy();
  });

  it("renders a release with its video, captions and linked demonstration", () => {
    const release = RELEASES[0];
    render(<MemoryRouter initialEntries={[`/whats-new/${release.slug}`]}><Routes><Route path="/whats-new/:slug" element={<WhatsNewReleasePage />} /></Routes></MemoryRouter>);
    expect(document.querySelector("video source")?.getAttribute("src")).toBe(release.video.mp4);
    expect(document.querySelector("video track")?.getAttribute("src")).toBe(release.video.captions);
    for (const section of release.sections) expect(screen.getByRole("heading", { level: 2, name: section.heading })).toBeTruthy();
    expect(USE_CASES.some(item => item.slug === release.useCaseSlug)).toBe(true);
  });

  it("ships the release assets, sitemap entries and Markdown alternates", () => {
    for (const release of RELEASES) {
      for (const file of [release.video.mp4, release.video.poster, release.video.captions]) expect(() => read(`public${file}`)).not.toThrow();
      expect(read("public/sitemap.xml")).toContain(`<loc>https://buildwithporter.com/whats-new/${release.slug}</loc>`);
      expect(read("public/llms-full.txt")).toContain(`Source: https://buildwithporter.com/whats-new/${release.slug}`);
      expect(markdownDocument(`/whats-new/${release.slug}`)).toContain(release.title);
    }
    expect(read("public/sitemap.xml")).toContain("<loc>https://buildwithporter.com/whats-new</loc>");
  });

  it("keeps release copy inside the site rules", () => {
    const banned = /\b(AI|agents?|automation|machine learning|LLM|MCP|copilot|debits?|credits?|GAAP|journal entr|reconciliation)\b|—/i;
    for (const release of RELEASES) {
      const words = [release.title, release.dek, release.label, ...release.sections.flatMap(s => [s.heading, ...(s.paragraphs ?? []), ...(s.items ?? [])])].join(" ");
      expect(words).not.toMatch(banned);
    }
  });
});
