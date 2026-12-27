import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { editorPicks } from "@/data/picks";
import {
  catalog, effectivePrice, filterAndSortPlans, getAnnualPlans, getClosedProviders, getDataScore, getPlanById, getRelatedPlans,
} from "@/lib/catalog";
import { addCompareId, MAX_COMPARE, parseCompareParam, removeCompareId } from "@/lib/compare";
import { computePlanCost, formatContract, formatRM, formatSpeed } from "@/lib/format";
import { allGuides, getGuideBySlug, headingId } from "@/lib/guides";
import type { Plan } from "@/lib/types";
import { validateCatalog, validateEditorial } from "@/lib/validate";

describe("catalog integrity", () => {
  it("passes all schema, source and relationship checks with zero errors", () => {
    const result = validateCatalog(catalog);
    expect(result.errors).toEqual([]);
  });

  it("has updated Dec 2026 coverage across mobile, 5G home, fibre, satellite and annual passes", () => {
    const count = (category: Plan["category"]) => catalog.plans.filter((plan) => plan.category === category).length;
    expect(catalog.plans.length).toBeGreaterThanOrEqual(165);
    expect(catalog.providers.length).toBeGreaterThanOrEqual(24);
    expect(count("prepaid")).toBeGreaterThanOrEqual(55);
    expect(count("postpaid")).toBeGreaterThanOrEqual(50);
    expect(count("home5g")).toBeGreaterThanOrEqual(18);
    expect(count("fibre")).toBeGreaterThanOrEqual(30);
    expect(getAnnualPlans().length).toBeGreaterThanOrEqual(5);
    expect(getClosedProviders().length).toBeGreaterThanOrEqual(4);
    expect(catalog.plans.filter((p) => p.contractMonths === null).length).toBe(0);
    expect(catalog.plans.filter((p) => p.category === "fibre" && p.uploadMbps === null).length).toBe(0);
  });

  it("only marks plans as unlimited when the data is genuinely uncapped", () => {
    for (const plan of catalog.plans) {
      if (plan.dataUnlimited) {
        expect(plan.dataGb, plan.id).toBeNull();
        expect(plan.dataSummary.toLowerCase(), plan.id).toMatch(/unlimited|uncapped/);
      }
    }
  });

  it("ships real self-hosted official logos and T&C/FUP fine print for all providers and plans", () => {
    for (const provider of catalog.providers) {
      expect(provider.logoFile, provider.id).toBeTruthy();
      const logoPath = path.resolve("public/logos", provider.logoFile!);
      expect(fs.existsSync(logoPath), `Missing logo file ${logoPath}`).toBe(true);
      expect(fs.statSync(logoPath).size, provider.id).toBeGreaterThan(200);
      expect(provider.tncUrl, provider.id).toMatch(/^https:\/\//);
      expect(provider.postFupThrottle, provider.id).toBeTruthy();
      expect(provider.etfPolicy, provider.id).toBeTruthy();
    }
    for (const plan of catalog.plans) {
      expect(plan.postFupSpeed, plan.id).toBeTruthy();
      expect(plan.etfNote, plan.id).toBeTruthy();
      expect((plan.tncHighlights ?? []).length, plan.id).toBeGreaterThanOrEqual(2);
    }
    expect(getPlanById("redone-home-5g-wifi-88")).toBeDefined();
  });

  it("has no duplicate provider or plan names", () => {
    const providerNames = catalog.providers.map((provider) => provider.name.toLowerCase());
    expect(new Set(providerNames).size).toBe(providerNames.length);
    const keys = catalog.plans.map((plan) => `${plan.providerId}::${plan.name.toLowerCase()}`);
    expect(new Set(keys).size).toBe(keys.length);
  });
});

describe("editorial integrity", () => {
  it("validates editors' picks and guides against the catalog", () => {
    const result = validateEditorial(catalog, editorPicks, allGuides);
    expect(result.errors).toEqual([]);
  });

  it("includes at least six guides including the MNP Port-Out guide", () => {
    expect(allGuides.length).toBeGreaterThanOrEqual(6);
    expect(getGuideBySlug("how-to-port-out-switch-telco-malaysia")).toBeDefined();
    expect(headingId("Price with context")).toBe("price-with-context");
  });
});

describe("filterAndSortPlans & cost calculator", () => {
  const all = catalog.plans;

  it("filters by category, network, billingCycle and features", () => {
    expect(filterAndSortPlans(all, { category: "fibre" }).every((p) => p.category === "fibre")).toBe(true);
    expect(filterAndSortPlans(all, { network: "satellite" }).length).toBeGreaterThanOrEqual(2);
    expect(filterAndSortPlans(all, { billingCycle: "annual" }).length).toBeGreaterThanOrEqual(5);
    expect(filterAndSortPlans(all, { features: ["5g-sa"] }).length).toBeGreaterThan(0);
    expect(filterAndSortPlans(all, { features: ["esim"] }).length).toBeGreaterThan(0);
    expect(filterAndSortPlans(all, { region: "borneo" }).length).toBeGreaterThan(0);
  });

  it("sorts by price, data and value score", () => {
    const asc = filterAndSortPlans(all, { category: "fibre", sort: "price-asc" });
    expect(effectivePrice(asc[0])).toBeLessThanOrEqual(effectivePrice(asc[asc.length - 1]));
    const val = filterAndSortPlans(all, { category: "fibre", sort: "value-desc" });
    expect(val.length).toBeGreaterThan(0);
    expect(getDataScore(asc[0])).toBeGreaterThan(0);
  });

  it("computes contract cost with promo expiry and 6% SST", () => {
    const c = computePlanCost({ price: 139, promoPrice: 99, promoMonths: 6, months: 24, sstIncluded: false, includeSst: true });
    expect(c.discountedMonths).toBe(6);
    expect(c.standardMonths).toBe(18);
    expect(c.savings).toBeGreaterThan(200);
    expect(c.total).toBeGreaterThan(3000);
  });

  it("supports up to 4 plans in compare helpers", () => {
    expect(MAX_COMPARE).toBe(4);
    let ids: string[] = [];
    for (const id of ["a", "b", "c", "d"]) {
      const res = addCompareId(ids, id);
      expect(res.added).toBe(true);
      ids = res.ids;
    }
    expect(addCompareId(ids, "e").reason).toBe("full");
    expect(removeCompareId(ids, "b")).toEqual(["a", "c", "d"]);
    expect(parseCompareParam("a,b,a,c,d,e")).toEqual(["a", "b", "c", "d"]);
  });

  it("formats RM, speed, contract and related plans cleanly", () => {
    expect(formatRM(28)).toBe("RM28");
    expect(formatSpeed(1000)).toBe("1Gbps");
    expect(formatContract(0)).toBe("No contract");
    const sample = getPlanById("unifi-home-fibre-500mbps")!;
    expect(getRelatedPlans(sample, 4).length).toBe(4);
  });
});
