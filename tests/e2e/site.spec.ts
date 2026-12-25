import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

async function expectNoOverflow(page: Page) {
  const metrics = await page.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth }));
  expect(metrics.scrollWidth, JSON.stringify(metrics)).toBeLessThanOrEqual(metrics.clientWidth + 1);
}

async function seriousA11yViolations(page: Page) {
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  return results.violations
    .filter((violation) => ["serious", "critical"].includes(violation.impact ?? ""))
    .map((violation) => ({ id: violation.id, impact: violation.impact, help: violation.help, targets: violation.nodes.slice(0, 4).map((node) => node.target) }));
}

async function waitForTotal(page: Page, expected: number) {
  await expect(page.locator(".results-count:visible [data-results-total]")).toHaveText(String(expected));
}

test.describe("home and discovery", () => {
  test("renders the complete reference-style home page without console errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto("/");
    await expect(page).toHaveTitle(/Sinyal/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/Compare Mobile, 5G Home/i);
    await expect(page.locator(".deal-card")).toHaveCount(5);
    await expect(page.locator(".home-showcase .category-tab")).toHaveCount(5);
    await expect(page.locator(".home-showcase .plan-card:visible")).toHaveCount(8);
    await expect(page.locator(".browse-tile")).toHaveCount(6);
    await expect(page.locator(".pick-card")).toHaveCount(4);
    await expect(page.locator(".network-card")).toHaveCount(3);
    expect(await page.locator(".provider-tile").count()).toBeGreaterThanOrEqual(10);
    await expect(page.locator(".guide-card")).toHaveCount(3);
    await expect(page.locator(".author-panel")).toBeVisible();
    await expectNoOverflow(page);
    expect(errors).toEqual([]);
  });

  test("home showcase tabs filter the visible cards", async ({ page }) => {
    await page.goto("/");
    const showcase = page.locator(".home-showcase");
    await showcase.locator(".category-tab").filter({ hasText: "Fibre" }).click();
    await expect(showcase.locator(".plan-card:visible")).toHaveCount(8);
    let categories = await showcase.locator(".plan-card:visible").evaluateAll((cards) => cards.map((card) => card.getAttribute("data-category")));
    expect(categories.every((category) => category === "fibre")).toBe(true);
    await showcase.locator(".category-tab").filter({ hasText: "Prepaid" }).click();
    await expect(showcase.locator(".plan-card:visible")).toHaveCount(8);
    categories = await showcase.locator(".plan-card:visible").evaluateAll((cards) => cards.map((card) => card.getAttribute("data-category")));
    expect(categories.every((category) => category === "prepaid")).toBe(true);
  });

  test("hero search sends the query to the plan explorer", async ({ page }) => {
    await page.goto("/");
    const search = page.getByLabel("Search mobile and broadband plans");
    await search.fill("Yes 5G");
    await search.press("Enter");
    await expect(page).toHaveURL(/\/plans\/\?q=Yes/);
    await expect(page.locator(".active-chip:visible").filter({ hasText: "Yes 5G" })).toBeVisible();
    await expect(page.locator(".plan-card:visible").first()).toBeVisible();
    const total = Number(await page.locator(".results-count:visible [data-results-total]").innerText());
    expect(total).toBeGreaterThan(0);
    expect(await page.locator(".plan-card:visible").count()).toBeLessThanOrEqual(12);
  });

  test("browse tile opens the explorer pre-filtered to fibre", async ({ page }) => {
    await page.goto("/");
    await page.locator("a.browse-tile").filter({ hasText: "Fibre broadband" }).click();
    await expect(page).toHaveURL(/category=fibre/);
    await expect(page.locator(".explorer-tabs .category-tab.is-active:visible")).toContainText("Fibre");
    await expect(page.locator(".active-chip:visible").filter({ hasText: "Fibre broadband" })).toBeVisible();
    await expect(page.locator(".plan-card:visible").first()).toBeVisible();
    await waitForTotal(page, 26);
    const categories = await page.locator(".plan-card:visible").evaluateAll((cards) => cards.map((card) => card.getAttribute("data-category")));
    expect(categories.length).toBe(12);
    expect(categories.every((category) => category === "fibre")).toBe(true);
  });

  test("providers directory links to a rich provider profile", async ({ page }) => {
    await page.goto("/providers/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/connecting to/i);
    expect(await page.locator(".provider-card").count()).toBeGreaterThanOrEqual(20);
    const uMobileCard = page.locator("a.provider-card").filter({ has: page.getByRole("heading", { name: "U Mobile", exact: true }) });
    await uMobileCard.click();
    await expect(page).toHaveURL(/\/providers\/umobile\//);
    await expect(page.locator(".profile-hero h1")).toHaveText("U Mobile");
    await expect(page.locator(".plan-card:visible").first()).toBeVisible();
    await expect(page.locator(".profile-aside").getByRole("link", { name: /Official|site|plans|U Mobile/i }).first()).toBeVisible();
  });
});

test.describe("plan explorer", () => {
  test("filters by provider and resets cleanly", async ({ page }) => {
    await page.goto("/plans/");
    await waitForTotal(page, 146);
    expect(await page.locator(".plan-card:visible").count()).toBe(12);
    await page.getByLabel("Provider").selectOption("umobile");
    await expect(page).toHaveURL(/providers=umobile/);
    await waitForTotal(page, 18);
    await expect(page.locator(".active-chip:visible").filter({ hasText: "U Mobile" })).toBeVisible();
    const providers = await page.locator(".plan-card:visible").evaluateAll((cards) => cards.map((card) => card.getAttribute("data-provider")));
    expect(providers.length).toBe(12);
    expect(providers.every((provider) => provider === "umobile")).toBe(true);
    await expect(page.locator(".results-page-label")).toContainText("Page 1 of 2");
    await page.locator(".filter-reset").click();
    await waitForTotal(page, 146);
    expect(await page.locator(".plan-card:visible").count()).toBe(12);
    await expect(page).not.toHaveURL(/providers=/);
  });

  test("applies category tabs, budget, sort and contract from the UI and URL", async ({ page }) => {
    await page.goto("/plans/");
    await waitForTotal(page, 146);
    await page.locator(".explorer-tabs button:visible").filter({ hasText: "Prepaid" }).click();
    await expect(page).toHaveURL(/category=prepaid/);
    await waitForTotal(page, 50);
    const categories = await page.locator(".plan-card:visible").evaluateAll((cards) => cards.map((card) => card.getAttribute("data-category")));
    expect(categories.length).toBe(12);
    expect(categories.every((category) => category === "prepaid")).toBe(true);

    await page.locator(".explorer-tabs button:visible").filter({ hasText: "Fibre" }).click();
    await expect(page).toHaveURL(/category=fibre/);
    await waitForTotal(page, 26);
    await page.getByLabel("Budget").selectOption("120");
    await expect(page).toHaveURL(/max=120/);
    await expect(page.locator(".active-chip:visible").filter({ hasText: "Up to RM120/mo" })).toBeVisible();
    await page.getByLabel("Sort by").selectOption("price-asc");
    await expect(page).toHaveURL(/sort=price-asc/);
    const prices = await page.locator(".plan-card:visible .plan-price .amount").allInnerTexts();
    const numeric = prices.map((value) => Number(value.replace(/[^0-9.]/g, "")));
    expect(numeric.length).toBeGreaterThan(0);
    expect(numeric.every((value) => value <= 120)).toBe(true);
    for (let index = 1; index < numeric.length; index += 1) expect(numeric[index - 1]).toBeLessThanOrEqual(numeric[index]);

    await page.goto("/plans/?category=prepaid&contract=no-contract");
    await expect(page.locator(".active-chip:visible").filter({ hasText: "No lock-in" })).toBeVisible();
    await expect(page.locator(".plan-card:visible").first()).toBeVisible();
    const featureRows = await page.locator(".plan-card:visible").evaluateAll((cards) => cards.map((card) => [...card.querySelectorAll(".plan-feature")].map((item) => item.textContent?.trim() ?? "")));
    expect(featureRows.length).toBeGreaterThan(0);
    expect(featureRows.every((rows) => rows.some((text) => text.includes("Contract: No lock-in")))).toBe(true);
  });

  test("paginates twelve plans per page and preserves the filters", async ({ page }) => {
    await page.goto("/plans/?category=fibre&sort=price-asc");
    await expect(page.locator(".active-chip:visible").filter({ hasText: "Fibre broadband" })).toBeVisible();
    await expect(page.locator(".results-page-label")).toContainText("Page 1 of 3");
    await expect(page.locator(".plan-card:visible")).toHaveCount(12);
    const firstPageName = (await page.locator(".plan-card:visible h3").first().innerText()).trim();
    await page.getByRole("button", { name: "Page 2" }).click();
    await expect(page).toHaveURL(/page=2/);
    await expect(page.locator(".results-page-label")).toContainText("Page 2 of 3");
    await expect(page.locator(".plan-card:visible")).toHaveCount(12);
    const secondPageName = (await page.locator(".plan-card:visible h3").first().innerText()).trim();
    expect(secondPageName).not.toBe(firstPageName);
    await page.getByRole("button", { name: "Next page" }).click();
    await expect(page).toHaveURL(/page=3/);
    await expect(page.locator(".plan-card:visible")).toHaveCount(2);
    await expect(page.getByRole("button", { name: "Next page" })).toBeDisabled();
    await page.getByRole("button", { name: "Previous page" }).click();
    await expect(page).toHaveURL(/page=2/);
    await expect(page.locator(".active-chip:visible").filter({ hasText: "Fibre broadband" })).toBeVisible();
  });

  test("shows a helpful empty state and resets", async ({ page }) => {
    await page.goto("/plans/?q=zzzz-no-such-plan");
    await expect(page.locator(".empty-state:visible")).toBeVisible();
    await expect(page.locator(".empty-state:visible h3")).toContainText(/No plans match/i);
    await page.locator(".empty-state:visible button").click();
    await expect(page.locator(".plan-card:visible").first()).toBeVisible();
    await waitForTotal(page, 146);
    await expect(page).not.toHaveURL(/q=/);
  });

  test("deep links hydrate without browser errors or mismatched content", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto("/plans/?category=fibre&max=150&sort=price-asc");
    await expect(page.locator(".explorer-tabs .category-tab.is-active:visible")).toContainText("Fibre");
    await expect(page.locator(".active-chip:visible").filter({ hasText: "Fibre broadband" })).toBeVisible();
    await expect(page.locator(".plan-card:visible").first()).toBeVisible();
    const categories = await page.locator(".plan-card:visible").evaluateAll((cards) => cards.map((card) => card.getAttribute("data-category")));
    expect(categories.length).toBeGreaterThan(0);
    expect(categories.every((category) => category === "fibre")).toBe(true);
    await page.goto("/compare/?ids=unifi-home-fibre-500mbps,time-fibre-home-600mbps");
    await expect(page.locator(".compare-table thead th.plan-col:visible")).toHaveCount(2);
    await page.waitForTimeout(300);
    expect(errors).toEqual([]);
  });

  test("explorer has no serious accessibility violations", async ({ page }) => {
    await page.goto("/plans/");
    await expect(page.locator(".plan-card:visible").first()).toBeVisible();
    await waitForTotal(page, 146);
    expect(await seriousA11yViolations(page)).toEqual([]);
  });
});

test.describe("comparison workflow", () => {
  test("adds up to three plans, blocks a fourth, persists across reload and removes/clears on compare page", async ({ page }) => {
    await page.goto("/plans/?category=prepaid");
    await expect(page.locator(".active-chip:visible").filter({ hasText: "Prepaid plans" })).toBeVisible();
    const cards = page.locator(".plan-card:visible");
    await expect(cards.first()).toBeVisible();
    expect(await cards.count()).toBe(12);
    const names: string[] = [];
    for (let index = 0; index < 3; index += 1) names.push((await cards.nth(index).locator("h3").innerText()).trim());

    await cards.nth(0).locator(".compare-toggle").click();
    await expect(page.locator(".compare-bar")).toContainText("1 of 3 selected");
    await cards.nth(1).locator(".compare-toggle").click();
    await cards.nth(2).locator(".compare-toggle").click();
    await expect(page.locator(".compare-bar")).toContainText("3 of 3 selected");
    await cards.nth(3).locator(".compare-toggle").click();
    await expect(page.locator(".compare-toast")).toContainText(/up to 3 plans/i);
    await expect(page.locator(".compare-bar")).toContainText("3 of 3 selected");

    await page.reload();
    await expect(page.locator(".compare-bar")).toContainText("3 of 3 selected");
    await page.locator(".compare-bar a.btn").click();
    await expect(page).toHaveURL(/\/compare\/\?ids=/);
    await expect(page.locator(".compare-table thead th.plan-col:visible")).toHaveCount(3);
    for (const name of names) await expect(page.locator(".compare-table")).toContainText(name);

    await page.locator(".compare-remove").first().click();
    await expect(page.locator(".compare-table thead th.plan-col:visible")).toHaveCount(2);
    await page.reload();
    await expect(page.locator(".compare-table thead th.plan-col:visible")).toHaveCount(2);
    await expect(page.locator(".compare-table")).toContainText(names[1]);
    await expect(page.locator(".compare-table")).toContainText(names[2]);

    await page.getByRole("button", { name: "Clear all" }).click();
    await expect(page.locator(".compare-empty:visible")).toBeVisible();
    await expect(page).toHaveURL(/\/compare\/$/);
  });

  test("empty compare page suggests plans and lets you start a comparison", async ({ page }) => {
    await page.goto("/compare/");
    await expect(page.locator(".compare-empty:visible")).toBeVisible();
    await expect(page.locator(".compare-suggestions .plan-card:visible")).toHaveCount(3);
    await page.locator(".compare-suggestions .compare-toggle:visible").first().click();
    await expect(page.locator(".compare-table thead th.plan-col:visible")).toHaveCount(1);
    await page.getByRole("link", { name: "Add another plan" }).click();
    await expect(page).toHaveURL(/\/plans\/$/);
    await expect(page.locator(".plan-card:visible").first()).toBeVisible();
    await waitForTotal(page, 146);
    await page.locator(".plan-card:visible .compare-toggle[aria-pressed='false']").first().click();
    await expect(page.locator(".compare-bar")).toContainText("2 of 3 selected");
    await page.locator(".compare-bar a.btn").click();
    await expect(page.locator(".compare-table thead th.plan-col:visible")).toHaveCount(2);
  });

  test("compare page has no serious accessibility violations", async ({ page }) => {
    await page.goto("/plans/?category=prepaid");
    await expect(page.locator(".active-chip:visible").filter({ hasText: "Prepaid plans" })).toBeVisible();
    const cards = page.locator(".plan-card:visible");
    await expect(cards.first()).toBeVisible();
    await cards.nth(0).locator(".compare-toggle").click();
    await cards.nth(1).locator(".compare-toggle").click();
    await page.locator(".compare-bar a.btn").click();
    await expect(page.locator(".compare-table")).toBeVisible();
    expect(await seriousA11yViolations(page)).toEqual([]);
  });
});

test.describe("details and editorial", () => {
  test("plan detail explains specs, fine print, source and adds to compare", async ({ page }) => {
    await page.goto("/plans/?category=fibre");
    await expect(page.locator(".active-chip:visible").filter({ hasText: "Fibre broadband" })).toBeVisible();
    const first = page.locator(".plan-card:visible").first();
    await expect(first).toBeVisible();
    const name = (await first.locator("h3").innerText()).trim();
    await first.locator(".plan-view").click();
    await expect(page).toHaveURL(/\/plans\/[a-z0-9-]+\/$/);
    await expect(page.locator(".detail-main-card h1")).toHaveText(name);
    await expect(page.locator(".detail-tabs")).toBeVisible();
    await expect(page.getByRole("heading", { name: "What you get" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Before you sign up" })).toBeVisible();
    expect(await page.locator(".detail-spec").count()).toBeGreaterThanOrEqual(6);
    await expect(page.locator(".buy-source a")).toHaveAttribute("href", /^https:\/\//);
    await page.locator(".detail-buy-box").getByRole("button", { name: /Add to Comparison/ }).click();
    await expect(page.locator(".compare-bar")).toContainText("1 of 3 selected");
    await expectNoOverflow(page);
  });

  test("guides index and article render with working table of contents", async ({ page }) => {
    await page.goto("/guides/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/Telco/i);
    const cards = page.locator("a.guide-card");
    expect(await cards.count()).toBeGreaterThanOrEqual(5);
    await cards.first().click();
    await expect(page).toHaveURL(/\/guides\/[a-z0-9-]+\//);
    await expect(page.locator(".article-hero-copy h1")).toBeVisible();
    expect(await page.locator(".article-body h2").count()).toBeGreaterThanOrEqual(5);
    const target = page.locator(".article-toc a").nth(1);
    const href = await target.getAttribute("href");
    await target.click();
    await expect(page).toHaveURL(new RegExp(`${href}$`));
    await expect(page.locator("#" + href?.slice(1))).toBeVisible();
    await expectNoOverflow(page);
  });

  test("about and methodology pages are complete", async ({ page }) => {
    await page.goto("/about/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/Telco shopping/i);
    await expect(page.locator(".principle-card")).toHaveCount(4);
    await page.goto("/methodology/");
    await expect(page.locator(".method-block")).toHaveCount(8);
    await expect(page.locator(".method-nav a").first()).toHaveAttribute("href", "#scope");
  });

  test("home has no serious accessibility violations", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".hero h1")).toBeVisible();
    expect(await seriousA11yViolations(page)).toEqual([]);
  });

  test("guide article and provider profile have no serious accessibility violations", async ({ page }) => {
    await page.goto("/guides/how-to-choose-a-mobile-plan-malaysia/");
    expect(await seriousA11yViolations(page)).toEqual([]);
    await page.goto("/providers/umobile/");
    expect(await seriousA11yViolations(page)).toEqual([]);
  });
});

test.describe("mobile experience", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("home, menu, explorer, compare and guide fit a phone screen", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".hero h1")).toBeVisible();
    await expectNoOverflow(page);
    await page.locator(".mobile-toggle").click();
    await expect(page.locator("#mobile-menu")).toBeVisible();
    await page.locator("#mobile-menu").getByRole("link", { name: "All plans" }).click();
    await expect(page).toHaveURL(/\/plans\/$/);
    await waitForTotal(page, 146);
    await expect(page.locator(".plan-card:visible").first()).toBeVisible();
    await expectNoOverflow(page);
    await page.getByLabel("Provider").selectOption("umobile");
    await expect(page).toHaveURL(/providers=umobile/);
    await waitForTotal(page, 18);
    await expect(page.locator(".active-chip:visible").filter({ hasText: "U Mobile" })).toBeVisible();
    await expectNoOverflow(page);
    await page.locator(".filter-reset").click();
    await waitForTotal(page, 146);

    const cards = page.locator(".plan-card:visible");
    await cards.nth(0).locator(".compare-toggle").click();
    await cards.nth(1).locator(".compare-toggle").click();
    await expect(page.locator(".compare-bar")).toContainText("2 of 3 selected");
    await page.locator(".compare-bar a.btn").click();
    await expect(page.locator(".compare-table")).toBeVisible();
    await expectNoOverflow(page);
    await page.screenshot({ path: "test-results/mobile-compare.png", fullPage: false });

    await page.goto("/guides/");
    await expect(page.locator("a.guide-card").first()).toBeVisible();
    await expectNoOverflow(page);
    await page.goto("/providers/");
    await expect(page.locator(".provider-card").first()).toBeVisible();
    await expectNoOverflow(page);
  });
});
