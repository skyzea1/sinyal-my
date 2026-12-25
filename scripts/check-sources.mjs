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
        headers: { "user-agent": "Mozilla/5.0 (compatible; SinyalSourceHealth/1.0; +https://github.com/skyzea1/sinyal-my)", "accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8" },
      });
      await response.body?.cancel();
      const status = response.status;
      results.push({ ...item, status, finalUrl: response.url, outcome: status < 400 ? "reachable" : status === 403 || status === 429 ? "blocked" : "needs-review" });
    } catch (error) {
      results.push({ ...item, status: "ERR", finalUrl: item.url, outcome: "needs-review", note: String(error?.message ?? error).slice(0, 140) });
    }
  }
}
await Promise.all(Array.from({ length: concurrency }, () => worker()));
results.sort((a, b) => a.label.localeCompare(b.label) || a.url.localeCompare(b.url));
const counts = { reachable: 0, blocked: 0, "needs-review": 0 };
for (const result of results) counts[result.outcome] += 1;
const stamp = new Date().toISOString();
const lines = [
  "# Sinyal source health",
  "",
  `Checked **${results.length}** unique URLs at ${stamp}.`, "",
  `- Reachable: **${counts.reachable}**`, "- Blocked by site (403/429 — not necessarily broken): **" + counts.blocked + "**", "- Needs review (network error or other 4xx/5xx): **" + counts["needs-review"] + "**", "",
  "This workflow checks whether source pages respond. It does not confirm that prices are still accurate — a human review is still required.", "",
  "| Outcome | Status | Kind | Label | URL | Note |",
  "| --- | --- | --- | --- | --- | --- |",
  ...results.map((result) => `| ${result.outcome} | ${result.status} | ${result.kind} | ${String(result.label).replace(/\|/g, "\\|")} | [link](${result.url}) | ${result.note ?? ""} |`),
  "",
];
fs.writeFileSync("source-health.md", lines.join("\n"));
fs.writeFileSync("source-health.json", JSON.stringify({ checkedAt: stamp, counts, results }, null, 2));
console.log(`Checked ${results.length} URLs: ${counts.reachable} reachable, ${counts.blocked} blocked, ${counts["needs-review"]} need review`);
console.log("Wrote source-health.md and source-health.json");
