import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { about } from "@/content/about";
import { legalPage, privacy, terms } from "@/content/legal";
import { solutions } from "@/content/solutions";
import { isShown, resolveText } from "@/lib/content";
import { AboutFacts } from "@/components/about/AboutFacts";
import { LegalProse } from "@/components/legal/LegalProse";

/*
 * HS-090: the v3 Company and legal pages. Review mode cannot be toggled on the running dev
 * server, so the production paths (strict gate, pending legal note) are proven here.
 */

afterEach(() => {
  vi.unstubAllEnvs();
});

const production = () => {
  vi.stubEnv("NODE_ENV", "production");
  vi.stubEnv("HS_REVIEW", "");
};

describe("About v3 content", () => {
  it("reads whole without the unconfirmed history and project clauses", () => {
    expect(resolveText(about.intro.statement)).toBe(
      "Horizon Softech places IT professionals with U.S. employers, in contract, contract-to-hire and direct-hire roles.",
    );
    expect(resolveText(about.intro.line)).toBe(
      "Today we place IT professionals. Employers bring us the role. IT professionals bring us their skills.",
    );
    expect(isShown(about.whatWeDo.project)).toBe(false);
  });

  it("renders no facts block while no company fact is confirmed", () => {
    production();
    const anyConfirmed = about.facts.items.some((item) => typeof item.value === "string");
    const html = renderToStaticMarkup(createElement(AboutFacts));
    if (!anyConfirmed) expect(html).toBe("");
  });
});

describe("Solutions v3 content", () => {
  it("holds the project types, template and process on C17", () => {
    for (const item of solutions.items) expect(item.confirm).toMatch(/^C17/);
    expect(solutions.template.confirm).toMatch(/^C17/);
    expect(solutions.howProjectsRun.confirm).toMatch(/^C17/);
    expect(resolveText(solutions.lead)).toBe("");
  });
});

describe.each([privacy, terms])("Legal v3 body ($h1)", (document) => {
  it("shows only the pending note in production while counsel has not approved", () => {
    production();
    const html = renderToStaticMarkup(createElement(LegalProse, { document }));
    if (isShown(document)) {
      expect(html).toContain("<h2");
      return;
    }
    expect(html).toContain(legalPage.pending.body);
    expect(html).toContain(`href="${legalPage.pending.link.href}"`);
    expect(html).not.toContain(document.sections[0]?.heading ?? "\u0000");
  });

  it("shows the draft in Prose in review mode, with no Last updated line until dated", () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("HS_REVIEW", "1");
    const html = renderToStaticMarkup(createElement(LegalProse, { document }));
    expect(html).toContain(`id="${document.sections[0]?.id}"`);
    expect(html).not.toContain(legalPage.lastUpdatedLabel);
  });
});
