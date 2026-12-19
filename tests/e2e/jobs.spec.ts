import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

/**
 * Find Jobs and compliance routes (HS-035 to HS-039, HS-045): every route
 * renders one h1, passes axe (serious/critical, WCAG 2.2 AA tags) and does not
 * scroll sideways, in both projects (desktop and 375px). The board is empty
 * at launch (src/content/jobs.ts), so sample roles are exercised through the
 * hidden preview route only.
 */

const routes = ["/jobs", "/jobs/submit-resume", "/jobs/faq", "/fraud-alert", "/eeo", "/accessibility", "/privacy", "/terms"];

/** The server treats a valid submit sent sooner than this after the page loaded as spam (limits.minSubmitMs). */
const settleMs = 3500;

/** A tiny file with a PDF name and type; the server checks the extension, MIME type and size. */
const pdf = { name: "resume.pdf", mimeType: "application/pdf", buffer: Buffer.from("%PDF-1.4\n%sample\n") };

async function expectNoMarkers(page: Page) {
  const html = await page.content();
  expect(html).not.toMatch(/\[confirm|\[counsel|confirm:/);
}

for (const route of routes) {
  test(`${route} renders one h1, passes axe, does not scroll sideways`, async ({ page }) => {
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /\S/);

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow, "horizontal overflow in px").toBeLessThanOrEqual(0);
    await expectNoMarkers(page);

    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    const blocking = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    expect(blocking.map((v) => `${v.id}: ${v.nodes.length} node(s)`)).toEqual([]);
  });
}

test("/privacy and /terms stay out of search while counsel review is pending", async ({ page }) => {
  for (const route of ["/privacy", "/terms"]) {
    await page.goto(route);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  }
});

test.describe("/jobs with no roles", () => {
  test("shows the empty state and the resume route, with no count and no filters", async ({ page }) => {
    await page.goto("/jobs");
    await expect(page.getByRole("heading", { level: 2, name: "No roles are posted right now" })).toBeVisible();
    await expect(page.locator('main a[href="/jobs/submit-resume"]').first()).toBeVisible();
    await expect(page.locator('main a[href="/fraud-alert"]').first()).toBeVisible();
    await expect(page.getByRole("search")).toHaveCount(0);
    await expect(page.getByText(/open roles?$/)).toHaveCount(0);
  });

  test("ignores filter values in the URL without error", async ({ page }) => {
    const response = await page.goto("/jobs?q=java&type=foo&page=9&sort=nonsense");
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 2, name: "No roles are posted right now" })).toBeVisible();
  });

  test("an unknown or malformed job key is a 404", async ({ page }) => {
    expect((await page.goto("/jobs/j9999-not-a-role"))?.status()).toBe(404);
    expect((await page.goto("/jobs/none"))?.status()).toBe(404);
    expect((await page.goto("/jobs/j9999-not-a-role/apply"))?.status()).toBe(404);
  });
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("/jobs shows its content", async ({ page }) => {
    await page.goto("/jobs");
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "No roles are posted right now" })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "Not seeing your role?" })).toBeVisible();
  });

  test("submit resume posts and says the form is not switched on", async ({ page }) => {
    await page.goto("/jobs/submit-resume");
    await page.locator("#candidate-first-name").fill("Test");
    await page.locator("#candidate-last-name").fill("Person");
    await page.locator("#candidate-email").fill("test@example.com");
    await page.locator("#candidate-phone").fill("+1 248 555 0100");
    await page.locator("#candidate-city-state").fill("Troy, MI");
    await page.locator("#candidate-skill-area").selectOption("other");
    await page.locator("#candidate-resume").setInputFiles(pdf);
    await page.locator("form button[type=submit]").click();
    await expect(page.getByText(/not switched on/i)).toBeVisible();
    await expect(page.getByText(/resume received/i)).toHaveCount(0);
  });
});

test.describe("submit resume form", () => {
  test("empty submit lists every required field and focuses the summary", async ({ page }) => {
    await page.goto("/jobs/submit-resume");
    await page.locator("form button[type=submit]").click();
    for (const id of ["candidate-first-name", "candidate-last-name", "candidate-email", "candidate-phone", "candidate-city-state", "candidate-skill-area", "candidate-resume"]) {
      await expect(page.locator(`#${id}`)).toHaveAttribute("aria-invalid", "true");
    }
    await expect(page.locator("[aria-labelledby=form-error-summary-title]")).toBeFocused();
    await expect(page.locator("#form-error-summary-title")).toHaveText("Please fix 7 problems before sending");
  });

  test("rejects a file that is not PDF, DOC or DOCX", async ({ page }) => {
    await page.goto("/jobs/submit-resume");
    await page.locator("#candidate-resume").setInputFiles({ name: "photo.png", mimeType: "image/png", buffer: Buffer.from("png") });
    await page.locator("form button[type=submit]").click();
    await expect(page.locator("#candidate-resume")).toHaveAttribute("aria-invalid", "true");
    await expect(page.getByText("Attach a PDF, DOC or DOCX file.").first()).toBeVisible();
  });

  test("blocks a resume over 5 MB before sending", async ({ page }) => {
    await page.goto("/jobs/submit-resume");
    await page.locator("#candidate-resume").setInputFiles({ name: "big.pdf", mimeType: "application/pdf", buffer: Buffer.alloc(6 * 1024 * 1024) });
    await page.locator("form button[type=submit]").click();
    await expect(page.getByText("Your file is larger than 5 MB. Attach a smaller one.").first()).toBeVisible();
  });

  test("a valid submit says the form is not switched on and never claims success", async ({ page }) => {
    await page.goto("/jobs/submit-resume");
    await page.locator("#candidate-first-name").fill("Test");
    await page.locator("#candidate-last-name").fill("Person");
    await page.locator("#candidate-email").fill("test@example.com");
    await page.locator("#candidate-phone").fill("+1 248 555 0100");
    await page.locator("#candidate-city-state").fill("Troy, MI");
    await page.locator("#candidate-skill-area").selectOption("other");
    await page.locator("#candidate-resume").setInputFiles(pdf);
    await page.waitForTimeout(settleMs);
    await page.locator("form button[type=submit]").click();
    await expect(page.getByRole("status").filter({ hasText: /not switched on/i })).toBeVisible();
    await expect(page.getByText(/resume received/i)).toHaveCount(0);
  });

  test("asks no work-authorization question", async ({ page }) => {
    await page.goto("/jobs/submit-resume");
    await expect(page.getByText(/work authori[sz]ation/i)).toHaveCount(0);
  });
});

test.describe("sample roles through the hidden preview route", () => {
  test("search is a GET round trip that keeps the query", async ({ page }) => {
    await page.goto("/system/content");
    const search = page.getByRole("search").first();
    await search.getByLabel("Keyword").fill("testing");
    await search.locator("button[type=submit]").click();
    await expect(page).toHaveURL(/[?&]q=testing/);
    await expect(page.getByRole("search").first().getByLabel("Keyword")).toHaveValue("testing");
  });

  test("a sample job renders its page with an apply action and no work-authorization line", async ({ page }) => {
    const response = await page.goto("/system/content/job?key=j9003-sample-testing-role-3");
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveText("Sample testing role 3");
    await expect(page.getByRole("link", { name: "Apply" }).first()).toBeVisible();
    await expect(page.getByText("Sample work authorization note.")).toHaveCount(0);
  });
});
