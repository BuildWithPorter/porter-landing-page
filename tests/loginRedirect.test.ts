import { describe, expect, it } from "vitest";
import vercel from "../vercel.json";

// Clients who type buildwithporter.com/login reach the app's sign-in directly (POR-6538).
describe("login forward", () => {
  it("forwards /login to the app", () => {
    const route = vercel.routes.find((r: { src?: string }) => r.src?.includes("login"));
    expect(route).toMatchObject({ status: 302, headers: { Location: "https://app.buildwithporter.com/" } });
    for (const path of ["/login", "/login/", "/sign-in", "/signin", "/log-in"]) {
      expect(new RegExp(route!.src).test(path)).toBe(true);
    }
  });
});
