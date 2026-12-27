import { chromium } from "@playwright/test";
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { setTimeout as delay } from "node:timers/promises";

const externalBase = process.env.BASE_URL;
const baseURL = (externalBase ?? "http://127.0.0.1:4173").replace(/\/$/, "");
const outDir = path.resolve("docs/screenshots");
fs.mkdirSync(outDir, { recursive: true });

let server = null;
if (!externalBase) {
  server = spawn(path.resolve("node_modules/.bin/serve"), ["out", "-l", "4173"], { stdio: "ignore" });
  let ready = false;
  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      const response = await fetch(baseURL);
      if (response.ok) { ready = true; break; }
    } catch {}
    await delay(500);
  }
  if (!ready) { server.kill(); throw new Error("Preview server did not become ready"); }
}

const browser = await chromium.launch();
try {
  const desktop = await browser.newContext({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1, reducedMotion: "reduce" });
  const page = await desktop.newPage();
  const shot = async (name, options = {}) => {
    await page.screenshot({ path: path.join(outDir, name), type: "png", ...options });
    console.log(`captured docs/screenshots/${name}`);
  };

  await page.goto(`${baseURL}/`, { waitUntil: "networkidle" });
  await page.waitForTimeout(350);
  await shot("home-desktop.png");
  await shot("home-full-desktop.png", { fullPage: true });

  await page.goto(`${baseURL}/plans/?category=fibre`, { waitUntil: "networkidle" });
  await page.waitForFunction(() => document.querySelector(".explorer-tabs .category-tab.is-active")?.textContent?.includes("Fibre"));
  await page.locator(".plan-card:visible").first().waitFor();
  await shot("plans-fibre-desktop.png");

  await page.goto(`${baseURL}/plans/unifi-home-fibre-500mbps/`, { waitUntil: "networkidle" });
  await page.locator(".detail-buy-box").waitFor();
  await shot("plan-detail-desktop.png");
  await shot("plan-detail-full-desktop.png", { fullPage: true });

  await page.goto(`${baseURL}/plans/?category=prepaid`, { waitUntil: "networkidle" });
  await page.waitForFunction(() => document.querySelector(".explorer-tabs .category-tab.is-active")?.textContent?.includes("Prepaid"));
  await page.locator(".plan-card:visible").first().waitFor();
  const toggles = page.locator(".plan-card:visible .compare-toggle");
  const compareCount = Math.min(3, await toggles.count());
  for (let index = 0; index < compareCount; index += 1) await toggles.nth(index).click();
  await page.locator(".compare-bar a.btn").click();
  await page.locator(".compare-table:visible").waitFor();
  await page.waitForTimeout(250);
  await shot("compare-desktop.png");

  await page.evaluate(() => window.localStorage.clear());
  await page.goto(`${baseURL}/providers/`, { waitUntil: "networkidle" });
  await page.locator(".provider-card").first().waitFor();
  await shot("providers-desktop.png");

  await page.goto(`${baseURL}/providers/umobile/`, { waitUntil: "networkidle" });
  await page.locator(".detail-hero-band").waitFor();
  await shot("provider-desktop.png");

  await page.goto(`${baseURL}/guides/how-to-port-out-switch-telco-malaysia/`, { waitUntil: "networkidle" });
  await page.locator(".guide-article").waitFor();
  await shot("guide-desktop.png");

  await page.goto(`${baseURL}/about/`, { waitUntil: "networkidle" });
  await shot("about-desktop.png");
  await desktop.close();

  const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: "reduce" });
  const mobilePage = await mobile.newPage();
  await mobilePage.goto(`${baseURL}/`, { waitUntil: "networkidle" });
  await mobilePage.waitForTimeout(300);
  await mobilePage.screenshot({ path: path.join(outDir, "home-mobile.png"), type: "png" });
  await mobilePage.screenshot({ path: path.join(outDir, "home-mobile-full.png"), type: "png", fullPage: true });
  console.log("captured docs/screenshots/home-mobile.png and home-mobile-full.png");
  await mobilePage.goto(`${baseURL}/plans/?category=prepaid`, { waitUntil: "networkidle" });
  await mobilePage.waitForFunction(() => document.querySelector(".explorer-tabs .category-tab.is-active")?.textContent?.includes("Prepaid"));
  await mobilePage.locator(".plan-card:visible").first().waitFor();
  await mobilePage.screenshot({ path: path.join(outDir, "plans-mobile.png"), type: "png" });
  console.log("captured docs/screenshots/plans-mobile.png");
  await mobile.close();
} finally {
  await browser.close();
  if (server) server.kill();
}
