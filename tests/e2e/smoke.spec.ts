import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

/**
 * HS-020 smoke suite: every public route renders with one h1, has no serious
 * or critical axe violations (WCAG 2.2 AA tags), does not scroll sideways, and
 * the contact form shows field errors and the honest "not switched on" state.
 * Runs in both Playwright projects (desktop and 375px).
 */

/** Every L1 route (docs/product/sitemap.md). Skill areas and Solutions are gated, see below. */
const routes = [
  "/",
  "/hire-talent",
  "/hire-talent/engagement-models",
  "/hire-talent/how-we-work",
  "/hire-talent/request-talent",
  "/jobs",
  "/jobs/submit-resume",
  "/jobs/faq",
  "/fraud-alert",
  "/about",
  "/contact",
  "/eeo",
  "/accessibility",
  "/privacy",
  "/terms",
];

/** 404 in a production build until their content is confirmed (C3: 3 skill areas; C17: one offering). */
const gatedRoutes = ["/hire-talent/skill-areas", "/solutions"];

/** The server treats a valid submit sent sooner than this after the page loaded as spam (limits.minSubmitMs). */
const settleMs = 3500;

const animationMs = 1200;

for (const route of routes) {
  test(`${route} renders one h1, passes axe, does not scroll sideways`, async ({ page }) => {
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);

    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toBeVisible();
    await expect(page).toHaveTitle(/\S/);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /\S/);

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow, "horizontal overflow in px").toBeLessThanOrEqual(0);

    // Let entrance animations finish: axe reads a half-faded element as low contrast.
    await page.waitForTimeout(animationMs);
    // StatementPin words sit at 0.2 opacity until scrolled through (motion.md 3.7: a transient
    // scroll state). They are an aria-hidden copy; the heading's text is the sr-only string.
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .exclude("[data-statement-word]")
      .analyze();
    const blocking = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    expect(blocking.map((v) => `${v.id}: ${v.nodes.length} node(s)`)).toEqual([]);
  });
}

test("an unknown service slug returns 404", async ({ page }) => {
  const response = await page.goto("/services/does-not-exist");
  expect(response?.status()).toBe(404);
});

for (const route of gatedRoutes) {
  test(`${route} returns 404 while its content is unconfirmed`, async ({ page }) => {
    const response = await page.goto(route);
    expect(response?.status()).toBe(404);
  });
}

test("sitemap.xml and robots.txt respond", async ({ request }) => {
  expect((await request.get("/sitemap.xml")).status()).toBe(200);
  expect((await request.get("/robots.txt")).status()).toBe(200);
});

test.describe("contact form", () => {
  test("empty submit shows a field error for every field, linked with aria-describedby", async ({ page }) => {
    await page.goto("/contact");
    // No wait: field errors win over the too-fast check, so an early empty submit still lists them.
    await page.locator("form button[type=submit]").click();

    for (const id of ["contact-topic", "contact-name", "contact-email", "contact-message"]) {
      const field = page.locator(`#${id}`);
      await expect(field).toHaveAttribute("aria-invalid", "true");
      await expect(field).toHaveAttribute("aria-describedby", new RegExp(`(^| )${id}-error$`));
      await expect(page.locator(`#${id}-error`)).toBeVisible();
    }
    // Focus moves to the error summary so the errors are announced.
    await expect(page.locator("[aria-labelledby=form-error-summary-title]")).toBeFocused();
  });

  test("a valid submit says the form is not switched on and never claims success", async ({ page }) => {
    await page.goto("/contact");
    await page.locator("#contact-topic").selectOption("hiring");
    await page.locator("#contact-name").fill("Test Person");
    await page.locator("#contact-email").fill("test@example.com");
    await page.locator("#contact-company").fill("Example Co");
    await page.locator("#contact-message").fill("This is a smoke test message.");
    await page.waitForTimeout(settleMs);
    await page.locator("form button[type=submit]").click();

    const status = page.getByRole("status");
    await expect(status).toContainText(/not switched on/i);
    await expect(page.getByText(/thank you|message sent|we have received/i)).toHaveCount(0);
  });
});
