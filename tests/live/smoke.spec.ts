import { expect, test } from "@playwright/test";

test.describe("live GitHub Pages smoke", () => {
  test("home loads with assets and is usable on a phone", async ({ page }) => {
    const failedRequests: string[] = [];
    page.on("requestfailed", (request) => failedRequests.push(`${request.method()} ${request.url()} — ${request.failure()?.errorText ?? "failed"}`));
    page.on("response", (response) => { if (response.status() >= 400) failedRequests.push(`${response.status()} ${response.url()}`); });
    const response = await page.goto("/");
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(/Sinyal/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/Find the plan/i);
    await expect(page.locator("a.category-card")).toHaveCount(4);
    await expect(page.locator(".pick-card").first()).toBeVisible();
    await page.waitForLoadState("networkidle");
    expect(failedRequests).toEqual([]);
    const scroll = await page.evaluate(() => ({ width: document.documentElement.scrollWidth, client: document.documentElement.clientWidth }));
    expect(scroll.width).toBeLessThanOrEqual(scroll.client + 1);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.reload();
    await page.locator(".mobile-toggle").click();
    await expect(page.locator("#mobile-menu")).toBeVisible();
    await expect(page.locator("#mobile-menu").getByRole("link", { name: "All plans" })).toBeVisible();
  });

  test("live explorer filters fibre and comparison works end to end", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto("/plans/?category=fibre");
    await expect(page.locator(".plan-card").first()).toBeVisible();
    const categories = await page.locator(".plan-card").evaluateAll((cards) => cards.map((card) => card.getAttribute("data-category")));
    expect(categories.length).toBeGreaterThanOrEqual(12);
    expect(categories.every((category) => category === "fibre")).toBe(true);
    const cards = page.locator(".plan-card");
    await cards.nth(0).locator(".compare-toggle").click();
    await cards.nth(1).locator(".compare-toggle").click();
    await expect(page.locator(".compare-bar")).toContainText("2 of 3 selected");
    await page.locator(".compare-bar a.btn").click();
    await expect(page).toHaveURL(/\/compare\/\?ids=/);
    await expect(page.locator(".compare-table thead th.plan-col")).toHaveCount(2);
    await page.reload();
    await expect(page.locator(".compare-table thead th.plan-col")).toHaveCount(2);
    expect(errors).toEqual([]);
  });

  test("SEO files, favicon and social image are served", async ({ request, baseURL }) => {
    const root = baseURL ?? "https://skyzea1.github.io/sinyal-my/";
    const base = root.endsWith("/") ? root : `${root}/`;
    for (const [path, type] of [["sitemap.xml", "xml"], ["robots.txt", "text"], ["favicon.svg", "image/svg"], ["og.png", "image/png"]] as const) {
      const response = await request.get(new URL(path, base).toString());
      expect(response.status(), path).toBe(200);
      expect(response.headers()["content-type"] ?? "", path).toContain(type === "xml" ? "xml" : type.split("/")[0]);
    }
    const sitemap = await request.get(new URL("sitemap.xml", base).toString());
    const body = await sitemap.text();
    expect(body).toContain("<urlset");
    expect(body).toContain("/plans/");
    expect(body).toContain("/providers/");
    expect(body).toContain("/guides/");
    const robots = await request.get(new URL("robots.txt", base).toString());
    const robotsBody = await robots.text();
    expect(robotsBody).toContain("Sitemap:");
  });
});
