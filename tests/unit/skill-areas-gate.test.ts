import { afterEach, describe, expect, it, vi } from "vitest";

/*
 * /hire-talent/skill-areas stays out of nav, footer, menu, Home, the sitemap and the index
 * until MIN_CONFIRMED_SKILL_AREAS areas are confirmed (one gate, nav.ts). The nav arrays are
 * built at module load, so each case re-imports under production env.
 */
const HREF = "/hire-talent/skill-areas";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe("skill-areas gate (closed in production while under threshold)", () => {
  it("leaves no link to the page anywhere while closed", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("HS_REVIEW", "");
    vi.resetModules();
    const { skillAreasPageIndexable, skillAreasPageExists, navItems, footer, nightMenu } = await import("@/content/nav");
    const { MIN_CONFIRMED_SKILL_AREAS, skillAreas } = await import("@/content/skillAreas");
    const { shown } = await import("@/lib/content");
    const { home } = await import("@/content/home");
    const { resolveLinks } = await import("@/components/home/HomeDoors");
    const { sitemapPages } = await import("@/lib/seo");

    const open = shown(skillAreas).length >= MIN_CONFIRMED_SKILL_AREAS;
    expect(skillAreasPageIndexable()).toBe(open);
    expect(skillAreasPageExists()).toBe(open);
    if (open) return;

    expect(JSON.stringify({ navItems, footer, nightMenu })).not.toContain(HREF);
    expect(JSON.stringify(resolveLinks(home.doors.employer.links))).not.toContain(HREF);
    expect(sitemapPages().map((page) => page.path)).not.toContain(HREF);
  });
});
