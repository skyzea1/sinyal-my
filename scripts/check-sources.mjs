import fs from "node:fs";

const catalog = JSON.parse(fs.readFileSync("src/data/catalog.json", "utf8"));
const targets = new Map();
const add = (url, label, kind) => {
  if (!url || targets.has(url)) return;
  targets.set(url, { url, label, kind });
};
for (const plan of catalog.plans) add(plan.sourceUrl, plan.name, "Plan source");
for (const provider of catalog.providers) {
  add(provider.officialUrl, provider.name, "Provider site");
  for (const source of provider.sources) add(source.url, `${provider.name} — ${source.label}`, "Provider source");
}

const list = [...targets.values()];
const concurrency = 6;
let cursor = 0;
const results = [];

async function worker() {
  while (cursor < list.length) {
    const item = list[cursor];
    cursor += 1;
    try {
      const response = await fetch(item.url, {
        redirect: "follow",
        signal: AbortSignal.timeout(18000),
        headers: {
          "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
          "accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
          "accept-language": "en-MY,en;q=0.9",
        },
      });
      await response.body?.cancel();
      const status = response.status;
      results.push({
        ...item,
        status,
        finalUrl: response.url,
        outcome: status < 400 ? "reachable" : status === 403 || status === 429 ? "blocked" : "needs-review",
      });
    } catch (error) {
      results.push({ ...item, status: "ERR", finalUrl: item.url, outcome: "needs-review", note: String(error?.message ?? error).slice(0, 140) });
    }
  }
}

await Promise.all(Array.from({ length: concurrency }, () => worker()));

// Optional headless Chromium retry for WAF-blocked URLs when Playwright is available
const blockedItems = results.filter((r) => r.outcome === "blocked");
if (blockedItems.length > 0 && process.env.SKIP_BROWSER_RETRY !== "1") {
  try {
    const { chromium } = await import("@playwright/test");
    const browser = await chromium.launch({ headless: true });
    const ctx = await browser.newContext({
      userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
      locale: "en-MY",
    });
    const page = await ctx.newPage();
    for (const item of blockedItems) {
      try {
        const resp = await page.goto(item.url, { waitUntil: "domcontentloaded", timeout: 15000 });
        const status = resp?.status() ?? item.status;
        if (status < 400) {
          item.status = status;
          item.finalUrl = page.url();
          item.outcome = "reachable";
          item.note = "Verified via headless Chromium";
        }
      } catch {
        // Keep blocked outcome
      }
    }
    await browser.close();
  } catch {
    // Playwright not installed in lightweight runner; keep HTTP results
  }
}

results.sort((a, b) => a.label.localeCompare(b.label) || a.url.localeCompare(b.url));
const counts = { reachable: 0, blocked: 0, "needs-review": 0 };
for (const result of results) counts[result.outcome] += 1;
const stamp = new Date().toISOString();
const lines = [
  "# Sinyal source health",
  "",
  `Checked **${results.length}** unique URLs at ${stamp}.`,
  "",
  `- Reachable: **${counts.reachable}**`,
  `- Blocked by WAF/bot-protection (403/429): **${counts.blocked}**`,
  `- Needs review (network error or other 4xx/5xx): **${counts["needs-review"]}**`,
  "",
  "This workflow checks whether source pages respond. It does not confirm that prices are still accurate — a human review is still required.",
  "",
  "| Outcome | Status | Kind | Label | URL | Note |",
  "| --- | --- | --- | --- | --- | --- |",
  ...results.map((result) => `| ${result.outcome} | ${result.status} | ${result.kind} | ${String(result.label).replace(/\|/g, "\\|")} | [link](${result.url}) | ${result.note ?? ""} |`),
  "",
];
fs.writeFileSync("source-health.md", lines.join("\n"));
fs.writeFileSync("source-health.json", JSON.stringify({ checkedAt: stamp, counts, results }, null, 2));
console.log(`Checked ${results.length} URLs: ${counts.reachable} reachable, ${counts.blocked} blocked, ${counts["needs-review"]} need review`);
