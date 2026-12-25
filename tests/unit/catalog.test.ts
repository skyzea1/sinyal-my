import { describe, expect, it } from "vitest";
import { editorPicks } from "@/data/picks";
import {
  catalog, effectivePrice, filterAndSortPlans, getDataScore, getPlanById, getRelatedPlans,
} from "@/lib/catalog";
import { addCompareId, MAX_COMPARE, parseCompareParam, removeCompareId } from "@/lib/compare";
import { formatContract, formatRM, formatSpeed } from "@/lib/format";
import { allGuides, getGuideBySlug, headingId } from "@/lib/guides";
import type { Plan } from "@/lib/types";
import { validateCatalog, validateEditorial } from "@/lib/validate";

describe("catalog integrity", () => {
  it("passes all schema, source and relationship checks", () => {
    const result = validateCatalog(catalog);
    expect(result.errors).toEqual([]);
  });

  it("has a substantial, balanced dataset across mobile, 5G home and fibre", () => {
    const count = (category: Plan["category"]) => catalog.plans.filter((plan) => plan.category === category).length;
    expect(catalog.plans.length).toBeGreaterThanOrEqual(70);
    expect(catalog.providers.length).toBeGreaterThanOrEqual(20);
    expect(count("prepaid")).toBeGreaterThanOrEqual(15);
    expect(count("postpaid")).toBeGreaterThanOrEqual(15);
    expect(count("home5g")).toBeGreaterThanOrEqual(8);
    expect(count("fibre")).toBeGreaterThanOrEqual(12);
    const fibreProviders = new Set(catalog.plans.filter((plan) => plan.category === "fibre").map((plan) => plan.providerId));
    expect(fibreProviders.size).toBeGreaterThanOrEqual(4);
  });

  it("only marks plans as unlimited when the data is genuinely uncapped", () => {
    for (const plan of catalog.plans) {
      if (plan.dataUnlimited) {
        expect(plan.dataGb, plan.id).toBeNull();
        expect(plan.dataSummary.toLowerCase(), plan.id).toMatch(/unlimited|uncapped/);
      }
    }
  });

  it("maps every fibre plan to a fibre network and every mobile plan to a mobile host network", () => {
    for (const plan of catalog.plans) {
      if (plan.category === "fibre") expect(plan.networkId, plan.id).toBe("fibre");
      else expect(plan.networkId, plan.id).not.toBe("fibre");
    }
  });

  it("has no duplicate provider or plan names that could confuse comparisons", () => {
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

  it("has three or four substantive editors' picks", () => {
    expect(editorPicks.length).toBeGreaterThanOrEqual(3);
    expect(editorPicks.length).toBeLessThanOrEqual(4);
    for (const pick of editorPicks) {
      expect(getPlanById(pick.planId), pick.planId).toBeDefined();
      expect(pick.reason.length).toBeGreaterThan(35);
    }
  });

  it("has at least five guides with substantial sections", () => {
    expect(allGuides.length).toBeGreaterThanOrEqual(5);
    for (const guide of allGuides) {
      expect(getGuideBySlug(guide.slug)).toEqual(guide);
      expect(guide.sections.length).toBeGreaterThanOrEqual(5);
      const words = guide.sections.flatMap((section) => [...(section.paragraphs ?? []), ...(section.bullets ?? []), ...(section.steps ?? [])]).join(" ").split(/\s+/).length;
      expect(words, guide.slug).toBeGreaterThan(350);
    }
  });

  it("creates stable heading anchors", () => {
    expect(headingId("Price with context")).toBe("price-with-context");
    expect(headingId("What’s next?")).toBe("whats-next");
  });
});

describe("filterAndSortPlans", () => {
  const all = catalog.plans;

  it("filters by category", () => {
    for (const category of ["prepaid", "postpaid", "home5g", "fibre"] as const) {
      const results = filterAndSortPlans(all, { category });
      expect(results.length).toBeGreaterThan(0);
      expect(results.every((plan) => plan.category === category)).toBe(true);
    }
  });

  it("filters by provider", () => {
    const providerId = "umobile";
    const expected = all.filter((plan) => plan.providerId === providerId).length;
    expect(expected).toBeGreaterThan(0);
    const results = filterAndSortPlans(all, { providers: [providerId] });
    expect(results.length).toBe(expected);
    expect(results.every((plan) => plan.providerId === providerId)).toBe(true);
  });

  it("uses the promotional price for budget filtering", () => {
    const results = filterAndSortPlans(all, { maxPrice: 30 });
    const expected = all.filter((plan) => effectivePrice(plan) <= 30);
    expect(results.length).toBe(expected.length);
    expect(results.length).toBeGreaterThan(0);
    expect(results.every((plan) => effectivePrice(plan) <= 30)).toBe(true);
  });

  it("filters no-contract and contracted plans correctly", () => {
    const flexible = filterAndSortPlans(all, { contract: "no-contract" });
    expect(flexible.length).toBeGreaterThan(0);
    expect(flexible.every((plan) => plan.contractMonths === 0)).toBe(true);
    const locked = filterAndSortPlans(all, { contract: "contract" });
    expect(locked.length).toBeGreaterThan(0);
    expect(locked.every((plan) => typeof plan.contractMonths === "number" && plan.contractMonths > 0)).toBe(true);
  });

  it("applies must-have features as AND conditions", () => {
    const results = filterAndSortPlans(all, { features: ["unlimited", "5g"] });
    expect(results.length).toBeGreaterThan(0);
    expect(results.every((plan) => plan.dataUnlimited && plan.is5g)).toBe(true);
    const noResults = filterAndSortPlans(all, { features: ["unlimited"], category: "prepaid" });
    expect(noResults.every((plan) => plan.dataUnlimited && plan.category === "prepaid")).toBe(true);
  });

  it("searches plan names, providers and perks case-insensitively", () => {
    const results = filterAndSortPlans(all, { q: "  TUNETALK  " });
    expect(results.length).toBeGreaterThan(0);
    expect(results.every((plan) => plan.providerId === "tunetalk")).toBe(true);
    expect(filterAndSortPlans(all, { q: "zzzz-no-such-plan" })).toEqual([]);
  });

  it("sorts by effective price in both directions", () => {
    const asc = filterAndSortPlans(all, { sort: "price-asc" });
    const desc = filterAndSortPlans(all, { sort: "price-desc" });
    for (let index = 1; index < asc.length; index += 1) expect(effectivePrice(asc[index - 1])).toBeLessThanOrEqual(effectivePrice(asc[index]));
    for (let index = 1; index < desc.length; index += 1) expect(effectivePrice(desc[index - 1])).toBeGreaterThanOrEqual(effectivePrice(desc[index]));
  });

  it("sorts by data allowance, treating unlimited plans as highest", () => {
    const sorted = filterAndSortPlans(all, { sort: "data-desc" });
    for (let index = 1; index < sorted.length; index += 1) expect(getDataScore(sorted[index - 1])).toBeGreaterThanOrEqual(getDataScore(sorted[index]));
    expect(getDataScore(sorted[0])).toBe(Number.POSITIVE_INFINITY);
  });

  it("puts editors' picks first in recommended order", () => {
    const results = filterAndSortPlans(all, { recommendedOrder: editorPicks.map((pick) => pick.planId) });
    expect(results[0].id).toBe(editorPicks[0].planId);
    expect(results[1].id).toBe(editorPicks[1].planId);
  });

  it("combines filters and search without leaking excluded plans", () => {
    const results = filterAndSortPlans(all, { category: "fibre", contract: "no-contract", maxPrice: 150, features: ["unlimited"] });
    for (const plan of results) {
      expect(plan.category).toBe("fibre");
      expect(plan.contractMonths).toBe(0);
      expect(effectivePrice(plan)).toBeLessThanOrEqual(150);
      expect(plan.dataUnlimited).toBe(true);
    }
  });
});

describe("related plans", () => {
  it("returns other plans in the same category, never the original", () => {
    for (const category of ["prepaid", "postpaid", "home5g", "fibre"] as const) {
      const plan = catalog.plans.find((item) => item.category === category)!;
      const related = getRelatedPlans(plan, 3);
      expect(related.length).toBeLessThanOrEqual(3);
      expect(related.length).toBeGreaterThan(0);
      expect(related.every((item) => item.id !== plan.id && item.category === plan.category)).toBe(true);
    }
  });
});

describe("compare helpers", () => {
  it("adds plans up to three and reports duplicates and overflow", () => {
    const first = addCompareId([], "a");
    expect(first).toEqual({ ids: ["a"], added: true });
    const duplicate = addCompareId(first.ids, "a");
    expect(duplicate).toEqual({ ids: ["a"], added: false, reason: "duplicate" });
    const second = addCompareId(first.ids, "b");
    const third = addCompareId(second.ids, "c");
    expect(third.ids).toHaveLength(MAX_COMPARE);
    const overflow = addCompareId(third.ids, "d");
    expect(overflow.added).toBe(false);
    expect(overflow.reason).toBe("full");
    expect(overflow.ids).toEqual(["a", "b", "c"]);
  });

  it("removes plans without disturbing the rest", () => {
    expect(removeCompareId(["a", "b", "c"], "b")).toEqual(["a", "c"]);
    expect(removeCompareId(["a"], "missing")).toEqual(["a"]);
  });

  it("parses shared URLs safely: trims, de-duplicates, filters unknown ids and caps at three", () => {
    const valid = new Set(["a", "b", "c", "d"]);
    expect(parseCompareParam("a, b, a, nope, c, d", valid)).toEqual(["a", "b", "c"]);
    expect(parseCompareParam("nope,also-nope", valid)).toEqual([]);
    expect(parseCompareParam(null)).toEqual([]);
    expect(parseCompareParam("a,,b", valid)).toEqual(["a", "b"]);
  });
});

describe("formatting", () => {
  it("formats ringgit amounts cleanly", () => {
    expect(formatRM(58)).toBe("RM58");
    expect(formatRM(12.5)).toBe("RM12.50");
    expect(formatRM(null)).toBe("Check price");
    expect(formatRM(undefined)).toBe("Check price");
  });

  it("formats broadband speeds", () => {
    expect(formatSpeed(300)).toBe("300Mbps");
    expect(formatSpeed(1000)).toBe("1Gbps");
    expect(formatSpeed(2500)).toBe("2.5Gbps");
    expect(formatSpeed(null)).toBe("Speed not listed");
  });

  it("formats contract lengths", () => {
    expect(formatContract(0)).toBe("No lock-in");
    expect(formatContract(24)).toBe("24-month contract");
    expect(formatContract(null)).toBe("Check terms");
  });
});
