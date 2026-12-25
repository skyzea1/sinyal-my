import rawCatalog from "../src/data/catalog.json";
import { guides } from "../src/data/guides";
import { editorPicks } from "../src/data/picks";
import { validateCatalog, validateEditorial } from "../src/lib/validate";
import type { Catalog } from "../src/lib/types";

const catalog = rawCatalog as unknown as Catalog;
const catalogResult = validateCatalog(catalog);
const editorialResult = validateEditorial(catalog, editorPicks, guides);
const errors = [...catalogResult.errors, ...editorialResult.errors];
const warnings = [...catalogResult.warnings, ...editorialResult.warnings];

const counts = Object.fromEntries(["prepaid", "postpaid", "home5g", "fibre"].map((category) => [category, catalog.plans.filter((plan) => plan.category === category).length]));
console.log(`Sinyal catalog: ${catalog.plans.length} plans, ${catalog.providers.length} providers, ${catalog.networks.length} networks`);
console.log(`Categories: ${JSON.stringify(counts)}`);
console.log(`Sources cited: ${new Set(catalog.plans.map((plan) => plan.sourceUrl)).size} unique plan source URLs`);
console.log(`Guides: ${guides.length}; editors' picks: ${editorPicks.length}`);
if (warnings.length) {
  console.log(`Warnings (${warnings.length}):`);
  for (const warning of warnings) console.log(`  - ${warning}`);
}
if (errors.length) {
  console.error(`Validation failed with ${errors.length} error(s):`);
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}
console.log("Data validation passed.");
