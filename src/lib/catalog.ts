import rawCatalog from "@/data/catalog.json";
import {
  CATEGORIES,
  FEATURE_FILTERS,
  SORT_OPTIONS,
  type BillingCycleFilter,
  type Catalog,
  type Category,
  type ClosedProvider,
  type ContractFilter,
  type FeatureKey,
  type Network,
  type Plan,
  type Provider,
  type RegionFilter,
  type SortKey,
} from "./types";

export const catalog = rawCatalog as unknown as Catalog;

const planById = new Map(catalog.plans.map((plan) => [plan.id, plan]));
const providerById = new Map(catalog.providers.map((provider) => [provider.id, provider]));
const networkById = new Map(catalog.networks.map((network) => [network.id, network]));

export function getAllPlans(): Plan[] {
  return catalog.plans;
}

export function getPlanById(id: string): Plan | undefined {
  return planById.get(id);
}

export function getProvider(id: string): Provider | undefined {
  return providerById.get(id);
}

export function getActiveProviders(): Provider[] {
  return catalog.providers.filter((p) => (p.status ?? "active") === "active");
}

export function getClosedProviders(): ClosedProvider[] {
  return catalog.closedProviders ?? [];
}

export function getNetwork(id: string): Network | undefined {
  return networkById.get(id);
}

export function effectivePrice(plan: Plan): number {
  return plan.promoPrice ?? plan.price;
}

export function hasPromo(plan: Plan): boolean {
  return typeof plan.promoPrice === "number" && plan.promoPrice < plan.price;
}

export function getPlansByProvider(providerId: string): Plan[] {
  return catalog.plans.filter((plan) => plan.providerId === providerId);
}

export function getPlansByCategory(category: Category): Plan[] {
  return catalog.plans.filter((plan) => plan.category === category);
}

export function getAnnualPlans(): Plan[] {
  return catalog.plans.filter((plan) => plan.billingCycle === "annual");
}

export function getProvidersByNetwork(networkId: string): Provider[] {
  return catalog.providers.filter((provider) => provider.networkIds.includes(networkId) && (provider.status ?? "active") !== "dormant");
}

export function getCategoryCounts(): Record<Category, number> {
  return Object.fromEntries(CATEGORIES.map((category) => [category, getPlansByCategory(category).length])) as Record<Category, number>;
}

export function getMinPriceByCategory(category: Category): number | null {
  const prices = getPlansByCategory(category).filter((p) => p.billingCycle !== "annual").map(effectivePrice);
  return prices.length ? Math.min(...prices) : null;
}

export function getProviderFromPrice(providerId: string): number | null {
  const prices = getPlansByProvider(providerId).map(effectivePrice);
  return prices.length ? Math.min(...prices) : null;
}

export function getCatalogStats() {
  const sourceUrls = new Set(catalog.plans.map((plan) => plan.sourceUrl));
  for (const provider of catalog.providers) {
    sourceUrls.add(provider.officialUrl);
    for (const source of provider.sources) sourceUrls.add(source.url);
  }
  return {
    plans: catalog.plans.length,
    providers: catalog.providers.length,
    activeProviders: getActiveProviders().length,
    closedProviders: getClosedProviders().length,
    mobileProviders: catalog.providers.filter((provider) => provider.kind !== "fibre" && provider.kind !== "satellite" && catalog.plans.some((plan) => plan.providerId === provider.id && plan.category !== "fibre")).length,
    fibreProviders: new Set(catalog.plans.filter((plan) => plan.category === "fibre").map((plan) => plan.providerId)).size,
    categories: CATEGORIES.length,
    sources: sourceUrls.size,
  };
}

export function parseCategory(value: string | null | undefined): Category | "all" {
  if (value && (CATEGORIES as readonly string[]).includes(value)) return value as Category;
  return "all";
}

export function parseContract(value: string | null | undefined): ContractFilter {
  if (value === "no-contract" || value === "contract") return value;
  return "any";
}

export function parseBillingCycle(value: string | null | undefined): BillingCycleFilter {
  if (value === "monthly" || value === "annual") return value;
  return "any";
}

export function parseRegion(value: string | null | undefined): RegionFilter {
  if (value === "nationwide" || value === "borneo") return value;
  return "any";
}

export function parseSort(value: string | null | undefined): SortKey {
  if (value && SORT_OPTIONS.some((option) => option.key === value)) return value as SortKey;
  return "recommended";
}

export function parseFeatures(value: string | null | undefined): FeatureKey[] {
  if (!value) return [];
  const valid = new Set(FEATURE_FILTERS.map((feature) => feature.key));
  return [...new Set(value.split(",").map((item) => item.trim()).filter((item): item is FeatureKey => valid.has(item as FeatureKey)))];
}

export interface PlanFilters {
  q?: string;
  category?: Category | "all";
  network?: string;
  providers?: string[];
  maxPrice?: number | null;
  contract?: ContractFilter;
  billingCycle?: BillingCycleFilter;
  region?: RegionFilter;
  features?: FeatureKey[];
  sort?: SortKey;
  recommendedOrder?: string[];
}

export function getDataScore(plan: Plan): number {
  if (plan.category === "fibre") return plan.downloadMbps ?? 0;
  if (plan.dataUnlimited) return Number.POSITIVE_INFINITY;
  if (typeof plan.dataGb === "number") return plan.dataGb;
  return 0;
}

export function getValueScore(plan: Plan): number {
  const price = Math.max(1, effectivePrice(plan));
  if (plan.category === "fibre") return (plan.downloadMbps ?? 0) / price;
  if (plan.dataUnlimited) return 2000 / price;
  if (typeof plan.dataGb === "number") return plan.dataGb / price;
  return 0;
}

function matchesFeature(plan: Plan, feature: FeatureKey): boolean {
  switch (feature) {
    case "unlimited": return plan.dataUnlimited;
    case "5g": return plan.is5g;
    case "5g-sa": return /5G[- ]?(?:A|SA)/i.test(plan.fiveGMode ?? "");
    case "hotspot": return plan.hotspotIncluded;
    case "router-ok": return plan.category === "home5g" || plan.category === "fibre" || plan.routerPolicy === "Router / MiFi Allowed";
    case "esim": return Boolean(plan.esimAvailable);
    case "roaming": return plan.roamingIncluded;
    case "no-fup": return /no fup|truly unlimited/i.test(plan.fupSummary ?? "");
    case "promo": return hasPromo(plan);
    case "calls": return plan.callsIncluded;
  }
}

export function filterAndSortPlans(plans: Plan[], filters: PlanFilters = {}): Plan[] {
  const query = (filters.q ?? "").trim().toLowerCase();
  const category = filters.category ?? "all";
  const network = filters.network && filters.network !== "all" ? filters.network : null;
  const providerSet = filters.providers?.length ? new Set(filters.providers) : null;
  const maxPrice = typeof filters.maxPrice === "number" && Number.isFinite(filters.maxPrice) ? filters.maxPrice : null;
  const contract = filters.contract ?? "any";
  const billingCycle = filters.billingCycle ?? "any";
  const region = filters.region ?? "any";
  const features = filters.features ?? [];
  const sort = filters.sort ?? "recommended";
  const rank = new Map((filters.recommendedOrder ?? []).map((id, index) => [id, index]));

  const filtered = plans.filter((plan) => {
    if (category !== "all" && plan.category !== category) return false;
    if (network && plan.networkId !== network) return false;
    if (providerSet && !providerSet.has(plan.providerId)) return false;
    if (maxPrice !== null && effectivePrice(plan) > maxPrice) return false;
    if (contract === "no-contract" && plan.contractMonths !== 0) return false;
    if (contract === "contract" && !(typeof plan.contractMonths === "number" && plan.contractMonths > 0)) return false;
    if (billingCycle === "annual" && plan.billingCycle !== "annual") return false;
    if (billingCycle === "monthly" && plan.billingCycle === "annual") return false;
    if (region === "borneo" && !/borneo|sabah|sarawak/i.test(plan.region ?? "")) return false;
    if (region === "nationwide" && /borneo|sabah|sarawak/i.test(plan.region ?? "")) return false;
    for (const feature of features) {
      if (!matchesFeature(plan, feature)) return false;
    }
    if (query) {
      const provider = getProvider(plan.providerId);
      const net = getNetwork(plan.networkId);
      const haystack = [
        plan.name, plan.tagline, plan.dataSummary, plan.dataShort, plan.hotspotSummary,
        plan.roamingSummary, plan.fiveGMode, plan.routerPolicy, plan.fupSummary, plan.region,
        ...(plan.perks ?? []), ...(plan.bestFor ?? []),
        provider?.name, provider?.typeLabel, net?.name, net?.shortName,
      ].filter(Boolean).join(" ").toLowerCase();
      for (const token of query.split(/\s+/)) {
        if (token && !haystack.includes(token)) return false;
      }
    }
    return true;
  });

  return [...filtered].sort((a, b) => {
    switch (sort) {
      case "price-asc": return effectivePrice(a) - effectivePrice(b) || a.name.localeCompare(b.name);
      case "price-desc": return effectivePrice(b) - effectivePrice(a) || a.name.localeCompare(b.name);
      case "data-desc": return getDataScore(b) - getDataScore(a) || effectivePrice(a) - effectivePrice(b);
      case "value-desc": return getValueScore(b) - getValueScore(a) || effectivePrice(a) - effectivePrice(b);
      case "name-asc": return a.name.localeCompare(b.name);
      default: {
        const ar = rank.has(a.id) ? rank.get(a.id)! : Number.MAX_SAFE_INTEGER;
        const br = rank.has(b.id) ? rank.get(b.id)! : Number.MAX_SAFE_INTEGER;
        if (ar !== br) return ar - br;
        const af = a.featured ? 0 : 1;
        const bf = b.featured ? 0 : 1;
        if (af !== bf) return af - bf;
        return effectivePrice(a) - effectivePrice(b) || a.name.localeCompare(b.name);
      }
    }
  });
}

export function getRelatedPlans(plan: Plan, limit = 4): Plan[] {
  const sameCategory = catalog.plans.filter((item) => item.category === plan.category && item.id !== plan.id);
  const score = (item: Plan) => (item.providerId !== plan.providerId ? 0 : 1) + (item.featured ? 0 : 1);
  return sameCategory.sort((a, b) => score(a) - score(b) || Math.abs(effectivePrice(a) - effectivePrice(plan)) - Math.abs(effectivePrice(b) - effectivePrice(plan))).slice(0, limit);
}

export function getSourceCount(): number {
  return getCatalogStats().sources;
}
