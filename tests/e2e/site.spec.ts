import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

async function expectNoOverflow(page: Page) {
  const metrics = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  expect(metrics.scrollWidth, JSON.stringify(metrics)).toBeLessThanOrEqual(metrics.clientWidth + 1);
}

async function seriousA11yViolations(page: Page) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  return results.violations
    .filter((violation) => ["serious", "critical"].includes(violation.impact ?? ""))
    .map((violation) => ({ id: violation.id, impact: violation.impact, help: violation.help, targets: violation.nodes.slice(0, 4).map((node) => node.target) }));
}

test.describe("home and discovery", () => {
  test("renders the complete home page without console errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto("/");
    await expect(page).toHaveTitle(/Sinyal/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/Find the plan/i);
    await expect(page.locator("a.category-card")).toHaveCount(4);
    await expect(page.locator(".pick-card").first()).toBeVisible();
    expect(await page.locator(".pick-card").count()).toBeGreaterThanOrEqual(3);
    expect(await page.locator(".provider-tile").count()).toBeGreaterThanOrEqual(10);
    await expect(page.locator(".network-card")).toHaveCount(2);
    await expect(page.locator(".guide-card").first()).toBeVisible();
    await expectNoOverflow(page);
    expect(errors).toEqual([]);
  });

  test("hero search sends the query to the plan explorer", async ({ page }) => {
    await page.goto("/");
    const search = page.getByLabel("Search mobile and broadband plans");
    await search.fill("Yes 5G");
    await search.press("Enter");
    await expect(page).toHaveURL(/\/plans\/\?q=Yes/);
    await expect(page.locator(".active-chip:visible").filter({ hasText: "Yes 5G" })).toBeVisible();
    await expect(page.locator(".plan-card:visible").first()).toBeVisible();
    const count = Number(await page.locator(".results-bar .results-count strong").innerText());
    expect(count).toBeGreaterThan(0);
  });

  test("category card opens the explorer pre-filtered to fibre", async ({ page }) => {
    await page.goto("/");
    await page.locator("a.category-card").filter({ hasText: "Fibre broadband" }).click();
    await expect(page).toHaveURL(/category=fibre/);
    await expect(page.locator(".category-tab.is-active:visible")).toContainText("Fibre");
    await expect(page.locator(".active-chip:visible").filter({ hasText: "Fibre broadband" })).toBeVisible();
    await expect(page.locator(".plan-card:visible").first()).toBeVisible();
    const categories = await page.locator(".plan-card:visible").evaluateAll((cards) => cards.map((card) => card.getAttribute("data-category")));
    expect(categories.length).toBeGreaterThan(0);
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
    const allCount = await page.locator(".plan-card:visible").count();
    expect(allCount).toBeGreaterThanOrEqual(70);
    const uMobile = page.locator(".provider-options label").filter({ hasText: "U Mobile" }).locator("input");
    await uMobile.check();
    await expect(page).toHaveURL(/providers=umobile/);
    const providers = await page.locator(".plan-card:visible").evaluateAll((cards) => cards.map((card) => card.getAttribute("data-provider")));
    expect(providers.length).toBeGreaterThan(0);
    expect(providers.every((provider) => provider === "umobile")).toBe(true);
    await page.locator(".filter-panel .filter-clear").click();
    await expect(page.locator(".plan-card:visible")).toHaveCount(allCount);
    await expect(page).not.toHaveURL(/providers=/);
  });

  test("applies category tabs, budget, sort and contract from the UI and URL", async ({ page }) => {
    await page.goto("/plans/");
    await page.locator(".category-tabs button:visible").filter({ hasText: "Prepaid" }).click();
    await expect(page).toHaveURL(/category=prepaid/);
    await expect(page.locator(".plan-card:visible").first()).toBeVisible();
    const categories = await page.locator(".plan-card:visible").evaluateAll((cards) => cards.map((card) => card.getAttribute("data-category")));
    expect(categories.every((category) => category === "prepaid")).toBe(true);

    await page.locator(".category-tabs button:visible").filter({ hasText: "Fibre" }).click();
    await expect(page).toHaveURL(/category=fibre/);
    await page.getByLabel("Maximum monthly price").fill("120");
    await expect(page).toHaveURL(/max=120/);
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
    const contractValues = await page.locator(".plan-card:visible .plan-spec").filter({ hasText: "Contract" }).locator(".plan-spec-value").allInnerTexts();
    expect(contractValues.length).toBeGreaterThan(0);
    expect(contractValues.every((value) => value === "No lock-in")).toBe(true);
  });

  test("shows a helpful empty state and resets", async ({ page }) => {
    await page.goto("/plans/?q=zzzz-no-such-plan");
    await expect(page.locator(".empty-state:visible")).toBeVisible();
    await expect(page.locator(".empty-state:visible h3")).toContainText(/No plans match/i);
    await page.locator(".empty-state:visible button").click();
    await expect(page.locator(".plan-card:visible").first()).toBeVisible();
    await expect(page).not.toHaveURL(/q=/);
  });

  test("deep links hydrate without browser errors or mismatched content", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto("/plans/?category=fibre&max=150&sort=price-asc");
    await expect(page.locator(".category-tab.is-active:visible")).toContainText("Fibre");
    await expect(page.locator(".plan-card:visible").first()).toBeVisible();
    const categories = await page.locator(".plan-card:visible").evaluateAll((cards) => cards.map((card) => card.getAttribute("data-category")));
    expect(categories.length).toBeGreaterThan(0);
    expect(categories.every((category) => category === "fibre")).toBe(true);
    await page.goto("/compare/?ids=unifi-home-fibre-500mbps,time-fibre-home-600mbps".replace("unifi", "unifi"));
    await expect(page.locator(".compare-table thead th.plan-col:visible")).toHaveCount(2);
    await page.waitForTimeout(300);
    expect(errors).toEqual([]);
  });

  test("explorer has no serious accessibility violations", async ({ page }) => {
    await page.goto("/plans/");
    await expect(page.locator(".plan-card:visible").first()).toBeVisible();
    expect(await seriousA11yViolations(page)).toEqual([]);
  });
});

test.describe("comparison workflow", () => {
  test("adds up to three plans, blocks a fourth, persists across reload and removes/clears on compare page", async ({ page }) => {
    await page.goto("/plans/?category=prepaid");
    const cards = page.locator(".plan-card:visible");
    await expect(cards.first()).toBeVisible();
    expect(await cards.count()).toBeGreaterThanOrEqual(4);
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
    await page.locator(".plan-card:visible .compare-toggle[aria-pressed='false']").first().click();
    await expect(page.locator(".compare-bar")).toContainText("2 of 3 selected");
    await page.locator(".compare-bar a.btn").click();
    await expect(page.locator(".compare-table thead th.plan-col:visible")).toHaveCount(2);
  });

  test("compare page has no serious accessibility violations", async ({ page }) => {
    await page.goto("/plans/?category=prepaid");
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
    const first = page.locator(".plan-card:visible").first();
    await expect(first).toBeVisible();
    const name = (await first.locator("h3").innerText()).trim();
    await first.locator(".plan-view").click();
    await expect(page).toHaveURL(/\/plans\/[a-z0-9-]+\/$/);
    await expect(page.locator(".detail-main-card h1")).toHaveText(name);
    await expect(page.getByRole("heading", { name: "What you get" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Before you sign up" })).toBeVisible();
    await expect(page.locator(".buy-source a")).toHaveAttribute("href", /^https:\/\//);
    await page.locator(".detail-buy-box").getByRole("button", { name: /Add to compare/ }).click();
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
    await expect(page.locator(".plan-card:visible").first()).toBeVisible();
    await expectNoOverflow(page);
    await page.locator(".filters-toggle").click();
    await expect(page.locator("#plan-filters")).toBeVisible();
    await page.locator(".filters-done").click();
    await expect(page.locator("#plan-filters")).toBeHidden();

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
