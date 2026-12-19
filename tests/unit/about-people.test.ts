import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AboutTeam } from "@/components/about/AboutTeam";
import { AboutValues } from "@/components/about/AboutValues";
import { about } from "@/content/about";
import { aboutTeam, aboutValues, valueIcon } from "@/content/aboutPeople";

/*
 * HS-052: About sections 3 (values) and 4 (team panel). Review mode cannot be toggled
 * on a running dev server, so production behaviour (no unconfirmed card, no sample
 * team, the join block alone) is proven here by rendering under each mode.
 */

const render = (component: () => unknown) => renderToStaticMarkup(createElement(component as () => null));
const decode = (text: string) => text.replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
const headings = (html: string) => [...html.matchAll(/<(h[1-6])\b/g)].map((m) => m[1]);

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("About values and team content", () => {
  it("keys an icon to every principle", () => {
    const keys = about.principles.items.map((item) => valueIcon(item.title));
    expect(new Set(keys).size).toBe(about.principles.items.length);
  });

  it("keeps every team piece and the philosophy paragraph behind a confirm note", () => {
    expect(aboutTeam.heading.confirm).toBeDefined();
    expect(aboutTeam.members).toHaveLength(6);
    for (const member of aboutTeam.members) {
      expect(member.confirm).toBe("sample content");
      expect(member.name).toBe("Team member name");
    }
    expect(aboutValues.philosophy.paragraph.confirm).toBe("sample content");
  });
});

describe.each(["1", "tags"])("production (HS_REVIEW=%s ignored)", (flag) => {
  it("renders no values block while every principle is unconfirmed", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("HS_REVIEW", flag);
    expect(about.principles.items.every((item) => item.confirm !== undefined)).toBe(true);
    expect(render(AboutValues)).toBe("");
  });

  it("renders the green panel with the join block alone, its heading as the h2", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("HS_REVIEW", flag);
    const html = decode(render(AboutTeam));
    expect(html).toContain(aboutTeam.join.heading);
    expect(html).toContain(aboutTeam.join.body);
    expect(html).toContain(`href="${aboutTeam.join.cta.href}"`);
    expect(html).toContain('data-media-slot="seekers"');
    expect(html).not.toContain("Team member name");
    expect(html).not.toContain("Leadership");
    expect(html).not.toMatch(/sample/i);
    expect(html).not.toContain("<dialog");
    expect(html).not.toContain("data-unconfirmed");
    expect(headings(html)).toEqual(["h2"]);
    expect(html).toContain(`aria-labelledby="${aboutTeam.id}-join-heading"`);
  });
});

describe("review mode (HS_REVIEW=1, development)", () => {
  it("shows the four value cards, the statement and the sample paragraph without tags", () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("HS_REVIEW", "1");
    const html = decode(render(AboutValues));
    for (const item of about.principles.items) expect(html).toContain(item.title);
    expect(html).toContain(about.principles.intro);
    expect(html).toContain(aboutValues.philosophy.chip);
    expect(html).toContain(aboutValues.philosophy.paragraph.value);
    expect(html).not.toContain("data-unconfirmed");
    expect(headings(html)).toEqual(["h2", "h3", "h3", "h3", "h3"]);
  });

  it("shows the team heading and six rows as dialog buttons, then the join block as an h3", () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("HS_REVIEW", "1");
    const html = decode(render(AboutTeam));
    expect(html.match(/<button type="button" aria-haspopup="dialog" aria-expanded="false"/g)).toHaveLength(6);
    expect(html.match(/Team member name/g)).toHaveLength(6);
    expect(html).toContain("<dialog");
    expect(headings(html)).toEqual(["h2", "h3"]);
    expect(html).toContain(`aria-labelledby="${aboutTeam.id}-heading"`);
    for (const slot of ["team-1", "team-2", "team-3", "team-4", "team-5", "team-6", "seekers"]) {
      expect(html).toContain(`data-media-slot="${slot}"`);
    }
  });

  it("tags each revealed piece with HS_REVIEW=tags", () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("HS_REVIEW", "tags");
    // Four cards and the paragraph; the heading and six rows.
    expect(render(AboutValues).match(/data-unconfirmed=""/g)).toHaveLength(5);
    expect(render(AboutTeam).match(/data-unconfirmed=""/g)).toHaveLength(7);
  });
});

describe("values block with one principle confirmed (production)", () => {
  it("shows that card, the chip and the statement, and not the gated paragraph or the other cards", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("HS_REVIEW", "1");
    const [first, ...rest] = about.principles.items;
    const item = first as { confirm?: string };
    const note = item.confirm;
    delete item.confirm;
    try {
      const html = decode(render(AboutValues));
      expect(html).toContain(first.title);
      for (const other of rest) expect(html).not.toContain(other.title);
      expect(html).toContain(aboutValues.philosophy.chip);
      expect(html).toContain(about.principles.intro);
      expect(html).not.toContain(aboutValues.philosophy.paragraph.value);
      expect(html.match(/<li[\s>]/g)).toHaveLength(1);
      expect(html).not.toContain("data-unconfirmed");
    } finally {
      item.confirm = note;
    }
  });
});
