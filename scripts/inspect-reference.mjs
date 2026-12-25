import { chromium } from "@playwright/test";
const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1440, height: 1100 }, colorScheme: "dark" });
const page = await context.newPage();
try {
  await page.goto("https://www.bestphoneplans.net/", { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(4000);
  const toggle = page.getByRole("button", { name: "Toggle theme" });
  if (await toggle.count()) { await toggle.first().click(); await page.waitForTimeout(1000); }
  console.log("TITLE", await page.title());
  const info = await page.evaluate(() => {
    const g = (selector, pseudo) => {
      const e = document.querySelector(selector);
      if (!e) return null;
      const c = getComputedStyle(e, pseudo || undefined);
      return { selector, color: c.color, bg: c.backgroundColor, bgImage: c.backgroundImage, font: c.fontFamily, size: c.fontSize, weight: c.fontWeight, radius: c.borderRadius, border: c.border, shadow: c.boxShadow };
    };
    const root = getComputedStyle(document.documentElement);
    const vars = {};
    for (const sheet of document.styleSheets) { try { for (const rule of sheet.cssRules) { if (rule.selectorText === ":root" || rule.selectorText === ".dark" || rule.selectorText === "[data-theme='dark']") { for (const prop of rule.style) if (prop.startsWith("--")) vars[prop] = rule.style.getPropertyValue(prop).trim(); } } } catch {} }
    const button = [...document.querySelectorAll("button")].find((b) => b.textContent.includes("Add to Comparison"));
    const chain = []; let node = button; for (let i = 0; i < 9 && node; i += 1) { const c = getComputedStyle(node); chain.push({ tag: node.tagName, cls: String(node.className).slice(0, 140), bg: c.backgroundColor, bgImage: c.backgroundImage, border: c.border, radius: c.borderRadius, color: c.color, w: Math.round(node.getBoundingClientRect().width), h: Math.round(node.getBoundingClientRect().height), before: { bg: getComputedStyle(node, "::before").backgroundImage, content: getComputedStyle(node, "::before").content }, after: { bg: getComputedStyle(node, "::after").backgroundImage } }); node = node.parentElement; }
    return { htmlClass: document.documentElement.className, bodyClass: document.body.className, body: g("body"), header: g("header"), h1: g("h1"), vars, chain };
  });
  console.log(JSON.stringify(info, null, 2));
  await page.screenshot({ path: "/tmp/bpp-dark.png" });
} catch (error) { console.log("ERR", error.message); }
await browser.close();
