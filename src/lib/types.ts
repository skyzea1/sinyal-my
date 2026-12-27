export const CATEGORIES = ["prepaid", "postpaid", "home5g", "fibre"] as const;
export type Category = (typeof CATEGORIES)[number];

export const CONFIDENCE_LEVELS = ["verified-official", "supplied-lead", "needs-review"] as const;
export type Confidence = (typeof CONFIDENCE_LEVELS)[number];

export type ProviderKind = "mno" | "mvno" | "fibre" | "satellite";
export type ProviderStatus = "active" | "partner" | "dormant";

export interface Network {
  id: string;
  name: string;
  shortName: string;
  operator: string;
  technology: string;
  coverageStat?: string;
  summary: string;
  description: string;
  color: string;
  softColor: string;
  brands: string[];
  facts: string[];
}

export interface ProviderSource {
  label: string;
  url: string;
}

export interface Provider {
  id: string;
  name: string;
  logoText: string;
  color: string;
  softColor: string;
  kind: ProviderKind;
  status?: ProviderStatus;
  typeLabel: string;
  networkIds: string[];
  tagline: string;
  description: string;
  officialUrl: string;
  highlights: string[];
  coverageNote: string;
  sources: ProviderSource[];
  logoFile?: string;
  tncUrl?: string;
  postFupThrottle?: string;
  fupPolicySummary?: string;
  routerRuleSummary?: string;
  etfPolicy?: string;
  depositPolicy?: string;
  noticePeriod?: string;
  simRegistrationCap?: string;
}

export interface ClosedProvider {
  id: string;
  name: string;
  closedDate: string;
  formerHost: string;
  status: string;
  reason: string;
  migrationNote: string;
  replacementProviderId: string;
}

export interface Plan {
  id: string;
  providerId: string;
  category: Category;
  name: string;
  price: number;
  promoPrice?: number | null;
  promoMonths?: number | null;
  priceNote?: string;
  billingCycle?: "monthly" | "annual";
  annualPrice?: number | null;
  sstIncluded?: boolean;
  dataSummary: string;
  dataGb: number | null;
  dataUnlimited: boolean;
  dataShort?: string;
  hotspotSummary: string;
  hotspotShort?: string;
  hotspotIncluded: boolean;
  callsSummary: string;
  callsShort?: string;
  callsIncluded: boolean;
  roamingSummary: string;
  roamingIncluded: boolean;
  perks: string[];
  contractMonths: number | null;
  networkId: string;
  is5g: boolean;
  fiveGMode?: string;
  routerPolicy?: string;
  region?: string;
  linesIncluded?: number;
  esimAvailable?: boolean;
  routerIncluded?: string;
  installationFee?: string;
  fupSummary?: string;
  postFupSpeed?: string;
  tncUrl?: string;
  etfNote?: string;
  upfrontFees?: string;
  tncHighlights?: string[];
  downloadMbps?: number | null;
  uploadMbps?: number | null;
  tagline: string;
  description: string;
  bestFor: string[];
  sourceUrl: string;
  sourceLabel?: string;
  confidence: Confidence;
  notes?: string;
  featured?: boolean;
}

export interface CatalogMeta {
  siteName: string;
  lastReviewed: string;
  updateLabel: string;
  currency: string;
  notes: string;
}

export interface Catalog {
  meta: CatalogMeta;
  networks: Network[];
  providers: Provider[];
  closedProviders?: ClosedProvider[];
  plans: Plan[];
}

export interface CategoryMeta {
  label: string;
  plural: string;
  eyebrow: string;
  description: string;
  color: string;
  softColor: string;
}

export const CATEGORY_META: Record<Category, CategoryMeta> = {
  prepaid: {
    label: "Prepaid",
    plural: "Prepaid plans",
    eyebrow: "Pay as you go",
    description: "Zero contract lock-in. Top up monthly or grab a 365-day backup SIM.",
    color: "#FF6A00",
    softColor: "#FFF0E7",
  },
  postpaid: {
    label: "Postpaid",
    plural: "Postpaid plans",
    eyebrow: "Monthly bill + perks",
    description: "Huge data pools, family multi-line shares, global roaming and streaming extras.",
    color: "#3B9EFF",
    softColor: "#EDF0FF",
  },
  home5g: {
    label: "5G & Wireless",
    plural: "5G & wireless home broadband",
    eyebrow: "Plug-and-play home internet",
    description: "5G home routers, SIM-only plans and Starlink satellite where fibre cannot reach.",
    color: "#8B5CF6",
    softColor: "#F2ECFF",
  },
  fibre: {
    label: "Fibre",
    plural: "Fibre broadband",
    eyebrow: "Fixed FTTH home internet",
    description: "Low-latency wired broadband from 50Mbps to 2Gbps across 8 Malaysian ISPs.",
    color: "#10B981",
    softColor: "#E6F7F1",
  },
};

export const FEATURE_FILTERS = [
  { key: "unlimited", label: "Unlimited data", help: "No fixed high-speed GB cap" },
  { key: "5g", label: "5G network", help: "Includes 5G radio access" },
  { key: "5g-sa", label: "5G SA / 5G-A", help: "Native 5G Standalone or 5G-Advanced" },
  { key: "hotspot", label: "Hotspot / Router", help: "Hotspot allowed or router included" },
  { key: "router-ok", label: "Router / MiFi OK", help: "Dedicated home plan or router-permitted SIM" },
  { key: "esim", label: "eSIM ready", help: "Provider supports eSIM activation" },
  { key: "roaming", label: "Roaming included", help: "Bundled regional or global roaming" },
  { key: "no-fup", label: "No FUP on 5G", help: "Advertised uncapped 5G without FUP throttling" },
  { key: "promo", label: "Active promo", help: "Discounted below standard monthly rate" },
  { key: "calls", label: "Calls included", help: "Bundled local voice minutes or unlimited calls" },
] as const;

export type FeatureKey = (typeof FEATURE_FILTERS)[number]["key"];

export const SORT_OPTIONS = [
  { key: "recommended", label: "Recommended" },
  { key: "price-asc", label: "Price: low to high" },
  { key: "price-desc", label: "Price: high to low" },
  { key: "data-desc", label: "Most data / speed" },
  { key: "value-desc", label: "Best value (GB or Mbps / RM)" },
  { key: "name-asc", label: "Name: A to Z" },
] as const;

export type SortKey = (typeof SORT_OPTIONS)[number]["key"];
export type ContractFilter = "any" | "no-contract" | "contract";
export type BillingCycleFilter = "any" | "monthly" | "annual";
export type RegionFilter = "any" | "nationwide" | "borneo";
