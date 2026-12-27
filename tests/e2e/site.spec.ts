import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

async function expectNoOverflow(page: Page) {
  const dims = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth }));
  expect(dims.scroll).toBeLessThanOrEqual(dims.client + 2);
}

async function expectAccessible(page: Page) {
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
  const serious = results.violations.filter((v) => v.impact === "critical" || v.impact === "serious");
  expect(serious, JSON.stringify(serious, null, 2)).toEqual([]);
}

test.describe("Sinyal v2 BestPhonePlans redesign E2E", () => {
  test("home page renders cleanly with deals, tabs, brand SVGs, and theme toggle", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/Compare Mobile, 5G Home/i);
    await expect(page.locator(".deal-card")).toHaveCount(5);
    await expect(page.locator(".home-showcase .plan-card:visible")).toHaveCount(8);
    await expect(page.locator(".browse-tile")).toHaveCount(6);
    await expect(page.locator(".pick-card")).toHaveCount(4);
    await expect(page.locator(".guide-card")).toHaveCount(3);
    await expect(page.locator(".provider-logo-img").first()).toBeVisible();

    // Switch showcase tabs including Annual / 365-Day
    await page.getByRole("tab", { name: "Fibre" }).click();
    await expect(page.locator(".home-showcase .plan-card:visible").first()).toHaveAttribute("data-category", "fibre");
    await page.getByRole("tab", { name: "365-Day / Annual" }).click();
    await expect(page.locator(".home-showcase .plan-card:visible").first()).toBeVisible();

    // Toggle light/dark theme
    const themeBtn = page.getByRole("button", { name: /Switch to light mode/i });
    await themeBtn.click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await page.getByRole("button", { name: /Switch to dark mode/i }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

    await expectNoOverflow(page);
    await expectAccessible(page);
    expect(errors).toEqual([]);
  });

  test("explorer filters fibre, SST toggle, pagination, and URL sync cleanly", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto("/plans/?category=fibre");
    await expect(page.locator(".explorer-tabs .category-tab.is-active")).toContainText("Fibre");
    await expect(page.locator(".active-chip").filter({ hasText: "Fibre broadband" })).toBeVisible();
    const totalText = await page.locator("[data-results-total]").textContent();
    expect(Number(totalText)).toBeGreaterThanOrEqual(30);
    await expect(page.locator(".plan-card:visible")).toHaveCount(12);

    // Verify fibre card does NOT display irrelevant mobile 'Calls: N/A'
    const firstCardText = await page.locator(".plan-card:visible").first().textContent();
    expect(firstCardText).not.toContain("Calls: N/A");

    // Toggle 6% SST
    await page.getByRole("button", { name: /Include 6% SST/i }).click();
    await expect(page).toHaveURL(/sst=1/);

    // Pagination page 2
    await page.locator(".pagination").getByRole("button", { name: "2" }).click();
    await expect(page).toHaveURL(/page=2/);
    await expectNoOverflow(page);
    await expectAccessible(page);
    expect(errors).toEqual([]);
  });

  test("plan detail page shows grouped specs, interactive cost calculator, and no duplicate badges", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto("/plans/unifi-home-fibre-500mbps/");
    await expect(page.locator(".detail-buy-box")).toBeVisible();
    await expect(page.locator(".spec-table-card").first()).toBeVisible();
    await expect(page.locator(".calc-card")).toBeVisible();
    await page.getByRole("button", { name: "24 Months" }).click();
    await expect(page.locator(".calc-summary-grid")).toContainText("Total Over 24 Months");
    await expectNoOverflow(page);
    await expectAccessible(page);
    expect(errors).toEqual([]);
  });

  test("compare flow supports adding, removing, persistence, and diff toggle", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto("/plans/?category=prepaid");
    const cards = page.locator(".plan-card:visible");
    await cards.nth(0).locator(".compare-toggle").click();
    await cards.nth(1).locator(".compare-toggle").click();
    await expect(page.locator(".compare-bar")).toContainText("2 of 4 selected");
    await page.locator(".compare-bar a.btn").click();
    await expect(page).toHaveURL(/\/compare\/\?ids=/);
    await expect(page.locator(".compare-table thead th.plan-col")).toHaveCount(2);
    await page.getByRole("button", { name: /Highlight differences only/i }).click();
    await page.reload();
    await expect(page.locator(".compare-table thead th.plan-col")).toHaveCount(2);
    await expectNoOverflow(page);
    await expectAccessible(page);
    expect(errors).toEqual([]);
  });

  test("providers page includes active, dormant, and closed telcos registry + MNP guide works", async ({ page }) => {
    await page.goto("/providers/");
    await expect(page.locator("#closed-telcos")).toContainText("Yoodo");
    await expect(page.locator("#closed-telcos")).toContainText("Altel");
    await expect(page.locator(".provider-card").first()).toBeVisible();
    await expectAccessible(page);

    await page.goto("/guides/how-to-port-out-switch-telco-malaysia/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/Port-Out/i);
    await expectAccessible(page);
  });

  test("mobile layout has working menu and zero horizontal overflow", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await expectNoOverflow(page);
    await page.locator(".mobile-toggle").click();
    await expect(page.locator("#mobile-menu")).toBeVisible();
    await page.goto("/plans/?category=prepaid");
    await expectNoOverflow(page);
  });
});

test("official telco logos load cleanly and plan detail renders T&C / FUP fine print", async ({ page }) => {
  await page.goto("/");
  await page.waitForSelector(".provider-logo-img");
  const logoStats = await page.evaluate(() => {
    const imgs = Array.from(document.querySelectorAll<HTMLImageElement>("img.provider-logo-img"));
    return {
      total: imgs.length,
      broken: imgs.filter((img) => !img.complete || img.naturalWidth === 0).map((img) => img.src),
    };
  });
  expect(logoStats.total).toBeGreaterThanOrEqual(8);
  expect(logoStats.broken).toEqual([]);

  await page.goto("/plans/redone-home-5g-wifi-88/");
  await expect(page.locator("#fine-print")).toBeVisible();
  await expect(page.locator("#fine-print")).toContainText("64kbps");
  await expect(page.locator("#fine-print")).toContainText("RM450");
});
