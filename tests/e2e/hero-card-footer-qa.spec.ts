import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

/**
 * hs-qa review of HS-050 and HS-051. Gaps the engineers' tests leave open:
 * axe on the hero card alone (its accessible name must contain its visible text, WCAG 2.5.3),
 * and the footer's flood layer never capturing the pointer on a short route.
 */

const CARD = 'a[href="/jobs"][aria-label]';

test.describe("Home hero card (HS-051)", () => {
  test("is one link, holds no form control, and passes axe on its own", async ({ page }) => {
    await page.goto("/");
    await page.waitForTimeout(1500);
    const card = page.locator(CARD).first();
    await expect(card).toBeVisible();
    expect(await card.locator("a").count()).toBe(0);
    expect(await card.locator("form, input, button, select, textarea").count()).toBe(0);

    const results = await new AxeBuilder({ page }).include(CARD).analyze();
    expect(results.violations.map((v) => `${v.id}: ${v.nodes.length} node(s)`)).toEqual([]);
  });
});

test.describe("Footer flood layer (HS-050)", () => {
  test("never captures the pointer or holds a focusable element, on a short route", async ({ page }) => {
    await page.goto("/privacy");
    const result = await page.evaluate(async () => {
      const flood = document.querySelector("[data-footer-flood]");
      if (!flood) return { missing: true, hits: -1, focusable: -1, pe: "" };
      let hits = 0;
      const step = Math.floor(window.innerHeight * 0.8);
      for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((resolve) => setTimeout(resolve, 30));
        for (let yy = 20; yy < window.innerHeight; yy += 60) {
          for (const fx of [0.05, 0.5, 0.95]) {
            const el = document.elementFromPoint(window.innerWidth * fx, yy);
            if (el && flood.contains(el)) hits += 1;
          }
        }
      }
      return {
        missing: false,
        hits,
        focusable: flood.querySelectorAll("a, button, input, select, textarea, [tabindex]").length,
        pe: getComputedStyle(flood).pointerEvents,
      };
    });
    expect(result.missing).toBe(false);
    expect(result.hits).toBe(0);
    expect(result.focusable).toBe(0);
    expect(result.pe).toBe("none");
  });
});
