import { chromium } from "@playwright/test";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 1100 } });
try {
  await page.goto("https://www.bestphoneplans.net/", { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(5000);
  console.log("TITLE", await page.title());
  const info = await page.evaluate(() => {
    const g = (selector) => {
      const e = document.querySelector(selector);
      if (!e) return null;
      const c = getComputedStyle(e);
      return { selector, color: c.color, bg: c.backgroundColor, bgImage: c.backgroundImage, font: c.fontFamily, size: c.fontSize, weight: c.fontWeight, radius: c.borderRadius, border: c.border, shadow: c.boxShadow };
    };
    return {
      body: g("body"), h1: g("h1"), header: g("header"), main: g("main"),
      links: [...document.querySelectorAll("a")].slice(0, 16).map((a) => a.textContent.trim()).filter(Boolean),
      buttons: [...document.querySelectorAll("button")].slice(0, 18).map((a) => a.textContent.trim()).filter(Boolean),
      gradients: [...document.querySelectorAll("div,article,section")].map((e) => ({ text: e.textContent.trim().slice(0, 60), bg: getComputedStyle(e).backgroundImage, radius: getComputedStyle(e).borderRadius, w: e.getBoundingClientRect?.()?.width })).filter((x) => x.bg.includes("gradient")).slice(0, 12),
      h1text: document.querySelector("h1")?.textContent,
      bodyBg: getComputedStyle(document.body).backgroundColor,
      stylesheets: [...document.styleSheets].map((s) => s.href).filter(Boolean).slice(0, 8),
    };
  });
  console.log(JSON.stringify(info, null, 2));
  await page.screenshot({ path: "/tmp/bpp.png" });
} catch (error) { console.log("ERR", error.message); }
await browser.close();
