import fs from "node:fs";
const report = JSON.parse(fs.readFileSync("pw-report.json", "utf8"));
const strip = (text) => String(text).replace(/\x1b\[[0-9;]*m/g, "");
function walk(suite) {
  for (const spec of suite.specs ?? []) {
    for (const test of spec.tests ?? []) {
      const result = test.results[test.results.length - 1];
      if (test.status !== "expected" && result.status !== "passed") {
        console.log(`\nFAIL: ${spec.title}`);
        for (const error of result.errors ?? []) {
          const message = strip(error.message ?? error.value ?? "");
          console.log(message.split("\n").slice(0, 28).join("\n"));
        }
      }
    }
  }
  for (const child of suite.suites ?? []) walk(child);
}
for (const suite of report.suites ?? []) walk(suite);
console.log(`\nSUMMARY: ${report.stats?.expected ?? "?"} passed, ${report.stats?.unexpected ?? "?"} failed, ${report.stats?.skipped ?? 0} skipped`);
