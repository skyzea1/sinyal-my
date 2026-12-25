export const CATEGORIES = ["prepaid", "postpaid", "home5g", "fibre"] as const;
export type Category = (typeof CATEGORIES)[number];

export const CONFIDENCE_LEVELS = ["verified-official", "supplied-lead", "needs-review"] as const;
export type Confidence = (typeof CONFIDENCE_LEVELS)[number];

export type ProviderKind = "mno" | "mvno" | "fibre";

export interface Network {
  id: string;
  name: string;
  shortName: string;
  operator: string;
  technology: string;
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
  typeLabel: string;
  networkIds: string[];
  tagline: string;
  description: string;
  officialUrl: string;
  highlights: string[];
  coverageNote: string;
  sources: ProviderSource[];
}

export interface Plan {
  id: string;
  providerId: string;
  category: Category;
  name: string;
  price: number;
  promoPrice?: number | null;
  priceNote?: string;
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
    description: "No monthly bill. Top up, stay in control, and switch when you need to.",
    color: "#F0642D",
    softColor: "#FFF0E7",
  },
  postpaid: {
    label: "Postpaid",
    plural: "Postpaid plans",
    eyebrow: "Bill with extras",
    description: "More data, roaming and device perks in exchange for a monthly commitment.",
    color: "#4867E8",
    softColor: "#EDF0FF",
  },
  home5g: {
    label: "5G Home",
    plural: "5G home broadband",
    eyebrow: "Wireless home internet",
    description: "A 5G router or SIM for home internet — quick to set up where fibre is not available.",
    color: "#7A4CE0",
    softColor: "#F2ECFF",
  },
  fibre: {
    label: "Fibre",
    plural: "Fibre broadband",
    eyebrow: "Wired home internet",
    description: "Fast, stable and built for streaming, gaming and working from home.",
    color: "#0D9476",
    softColor: "#E6F7F1",
  },
};

export const FEATURE_FILTERS = [
  { key: "unlimited", label: "Unlimited data", help: "No high-speed data cap" },
  { key: "5g", label: "5G network", help: "Plan explicitly includes 5G" },
  { key: "hotspot", label: "Hotspot / Wi-Fi", help: "Hotspot allowed or home Wi-Fi included" },
  { key: "roaming", label: "Roaming included", help: "At least one roaming benefit listed" },
  { key: "calls", label: "Calls included", help: "Voice calls included in the plan" },
] as const;

export type FeatureKey = (typeof FEATURE_FILTERS)[number]["key"];

export const SORT_OPTIONS = [
  { key: "recommended", label: "Recommended" },
  { key: "price-asc", label: "Price: low to high" },
  { key: "price-desc", label: "Price: high to low" },
  { key: "data-desc", label: "Most data" },
  { key: "name-asc", label: "Name: A to Z" },
] as const;

export type SortKey = (typeof SORT_OPTIONS)[number]["key"];
export type ContractFilter = "any" | "no-contract" | "contract";
