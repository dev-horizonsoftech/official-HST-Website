import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

/**
 * HS-027 Home body (reference A replica): section order, one h1 with headings
 * from h2 down, keyboard-operable process accordion and FAQ, the glass
 * request-talent form wired to the real action, reduced motion and no-JS reading.
 */

const sections = ["start-here", "three-ways-to-hire", "how-it-works", "for-it-professionals", "faq", "request-talent"];

test.describe("Home body", () => {
  test("renders the sections in the reference's order with one h1", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("h1")).toHaveCount(1);
    const tops: number[] = [];
    for (const id of sections) {
      const heading = page.locator(`#${id}-heading`);
      await expect(heading).toHaveCount(1);
      tops.push(await heading.evaluate((el) => el.getBoundingClientRect().top + window.scrollY));
    }
    expect([...tops].sort((a, b) => a - b)).toEqual(tops);
  });

  test("process accordion opens by keyboard", async ({ page }) => {
    await page.goto("/");
    const buttons = page.locator("#how-it-works-heading").locator("xpath=ancestor::section").locator("button[aria-expanded]");
    await expect(buttons).toHaveCount(4);
    await expect(buttons.nth(0)).toHaveAttribute("aria-expanded", "true");
    await buttons.nth(2).focus();
    await expect(buttons.nth(2)).toHaveAttribute("aria-expanded", "true");
    await expect(buttons.nth(0)).toHaveAttribute("aria-expanded", "false");
  });

  test("FAQ tabs and items work from the keyboard", async ({ page }) => {
    await page.goto("/");
    const faq = page.locator("#faq-heading").locator("xpath=ancestor::section");
    const tabs = faq.getByRole("tab");
    await expect(tabs).toHaveCount(2);
    await tabs.nth(0).focus();
    await page.keyboard.press("ArrowRight");
    await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
    await expect(tabs.nth(1)).toBeFocused();
    const items = faq.getByRole("tabpanel").locator("button[aria-expanded]");
    await expect(items.first()).toHaveAttribute("aria-expanded", "true");
    await items.nth(1).focus();
    await page.keyboard.press("Enter");
    await expect(items.nth(1)).toHaveAttribute("aria-expanded", "true");
    await expect(items.first()).toHaveAttribute("aria-expanded", "false");
  });

  test("request form shows field errors on an empty submit", async ({ page }) => {
    await page.goto("/");
    const form = page.locator("#request-talent-heading").locator("xpath=ancestor::section").locator("form");
    await form.getByRole("button", { name: /send request/i }).click();
    await expect(form.locator('[aria-invalid="true"]').first()).toBeVisible();
  });

  test("has no serious or critical axe violations in the body", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .include(sections.map((id) => `section[aria-labelledby="${id}-heading"]`))
      .analyze();
    const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    expect(serious.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
  });

  test("reduced motion shows both doors without pinning", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const scene = page.locator('section[aria-labelledby="start-here-heading"]');
    await expect(scene).toHaveAttribute("data-scene", "off");
    await expect(scene.locator("article")).toHaveCount(2);
    for (const card of await scene.locator("article").all()) await expect(card).toBeVisible();
  });
});

/**
 * HS-050: the footer's flood circle scales to 6000px; it may rise over the previous
 * section but must never lengthen the page below the footer.
 */
async function expectPageEndsAtFooter(page: Page) {
  await page.goto("/");
  const gap = await page.evaluate(async () => {
    const height = () => document.documentElement.scrollHeight;
    for (let y = 0; y < height(); y += window.innerHeight) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 50));
    }
    window.scrollTo(0, height());
    await new Promise((resolve) => setTimeout(resolve, 300));
    const footer = document.querySelector("[data-footer]");
    if (!footer) return Number.NaN;
    return height() - (footer.getBoundingClientRect().bottom + window.scrollY);
  });
  expect(Math.abs(gap)).toBeLessThanOrEqual(1);
}

test.describe("Home footer", () => {
  test("the page ends at the footer's bottom edge", async ({ page }) => {
    await expectPageEndsAtFooter(page);
  });

  test("the page ends at the footer's bottom edge under reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expectPageEndsAtFooter(page);
  });
});

test.describe("Home body without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("every FAQ answer and process step is readable", async ({ page }) => {
    await page.goto("/");
    const faq = page.locator("#faq-heading").locator("xpath=ancestor::section");
    for (const region of await faq.getByRole("region").all()) await expect(region).toBeVisible();
    const process = page.locator("#how-it-works-heading").locator("xpath=ancestor::section");
    for (const body of await process.locator("[id^='how-it-works-panel-']").all()) await expect(body).toBeVisible();
  });
});
