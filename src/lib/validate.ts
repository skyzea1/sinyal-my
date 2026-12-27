import { CATEGORIES, CONFIDENCE_LEVELS, type Catalog, type Plan } from "./types";

export interface ValidationResult {
  errors: string[];
  warnings: string[];
}

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const HEX = /^#[0-9a-fA-F]{6}$/;

function isHttpsUrl(value: unknown): value is string {
  if (typeof value !== "string") return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:";
  } catch {
    return false;
  }
}

export function validateCatalog(catalog: Catalog): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!catalog || typeof catalog !== "object") return { errors: ["Catalog is missing"], warnings };
  const { meta, networks, providers, plans } = catalog;
  if (!meta?.siteName || !meta?.lastReviewed || !meta?.currency) errors.push("Catalog meta is incomplete");
  if (!Array.isArray(networks) || networks.length < 3) errors.push("Catalog must define at least three networks");
  if (!Array.isArray(providers) || providers.length < 10) errors.push("Catalog must define at least ten providers");
  if (!Array.isArray(plans) || plans.length < 50) errors.push("Catalog must define at least fifty plans");

  const networkIds = new Set<string>();
  for (const network of networks ?? []) {
    if (!network.id || !SLUG.test(network.id) || networkIds.has(network.id)) errors.push(`Invalid or duplicate network id: ${network.id}`);
    networkIds.add(network.id);
    if (!HEX.test(network.color)) errors.push(`Network ${network.id} has invalid color ${network.color}`);
  }

  const providerIds = new Set<string>();
  for (const provider of providers ?? []) {
    if (!provider.id || !SLUG.test(provider.id) || providerIds.has(provider.id)) errors.push(`Invalid or duplicate provider id: ${provider.id}`);
    providerIds.add(provider.id);
    if (!isHttpsUrl(provider.officialUrl)) errors.push(`Provider ${provider.id} has invalid officialUrl`);
    if (!HEX.test(provider.color)) errors.push(`Provider ${provider.id} has invalid color ${provider.color}`);
    for (const netId of provider.networkIds ?? []) {
      if (!networkIds.has(netId)) errors.push(`Provider ${provider.id} references unknown network ${netId}`);
    }
  }

  const planIds = new Set<string>();
  const categoryCounts: Record<string, number> = Object.fromEntries(CATEGORIES.map((c) => [c, 0]));
  const validConfidence = new Set<string>(CONFIDENCE_LEVELS);

  for (const plan of plans ?? []) {
    const where = `Plan ${plan.id ?? "<missing>"}`;
    if (!plan.id || !SLUG.test(plan.id) || planIds.has(plan.id)) errors.push(`${where} has invalid or duplicate id`);
    planIds.add(plan.id);
    if (!providerIds.has(plan.providerId)) errors.push(`${where} references unknown provider ${plan.providerId}`);
    if (!networkIds.has(plan.networkId)) errors.push(`${where} references unknown network ${plan.networkId}`);
    if (!(plan.category in categoryCounts)) errors.push(`${where} has unknown category ${plan.category}`);
    else categoryCounts[plan.category] += 1;
    if (!validConfidence.has(plan.confidence)) errors.push(`${where} has invalid confidence ${plan.confidence}`);
    if (typeof plan.price !== "number" || !Number.isFinite(plan.price) || plan.price <= 0) errors.push(`${where} has invalid price`);
    if (plan.promoPrice !== undefined && plan.promoPrice !== null) {
      if (typeof plan.promoPrice !== "number" || plan.promoPrice <= 0 || plan.promoPrice >= plan.price) errors.push(`${where} has invalid promoPrice`);
      if (!plan.priceNote) warnings.push(`${where} has a promo price but no priceNote`);
    }
    if (!(plan.contractMonths === null || (Number.isInteger(plan.contractMonths) && plan.contractMonths >= 0))) errors.push(`${where} has an invalid contractMonths`);
    if (!isHttpsUrl(plan.sourceUrl)) errors.push(`${where} has an invalid sourceUrl: ${plan.sourceUrl}`);
    for (const field of ["name", "tagline", "description", "dataSummary", "hotspotSummary", "callsSummary", "roamingSummary"] as const) {
      if (!plan[field] || typeof plan[field] !== "string") errors.push(`${where} is missing ${field}`);
    }
    if (!Array.isArray(plan.perks) || plan.perks.length === 0) errors.push(`${where} needs at least one perk or inclusion`);
    if (!Array.isArray(plan.bestFor) || plan.bestFor.length === 0) warnings.push(`${where} has no bestFor tags`);
    if (plan.dataGb !== null && (!Number.isFinite(plan.dataGb) || plan.dataGb <= 0)) errors.push(`${where} dataGb must be a positive number or null`);
    if (plan.dataUnlimited && plan.dataGb !== null) errors.push(`${where} cannot be both unlimited and have a fixed dataGb`);
    if (plan.dataUnlimited && !/unlimited|uncapped/i.test(plan.dataSummary)) errors.push(`${where} is marked unlimited but its data summary does not say unlimited/uncapped`);
    if (plan.category === "fibre") {
      if (plan.networkId !== "fibre") errors.push(`${where} is fibre and must use networkId 'fibre'`);
      if (plan.is5g) errors.push(`${where} is fibre and should not be marked as a 5G plan`);
      if (!plan.downloadMbps || plan.downloadMbps <= 0) errors.push(`${where} must have a positive downloadMbps`);
      if (plan.uploadMbps !== null && plan.uploadMbps !== undefined && plan.uploadMbps <= 0) errors.push(`${where} has an invalid uploadMbps`);
    } else {
      if (plan.networkId === "fibre") errors.push(`${where} is not fibre but uses networkId 'fibre'`);
      if (plan.category === "home5g" && plan.networkId !== "satellite" && !plan.is5g) errors.push(`${where} is 5G home broadband and must be marked is5g`);
    }
  }
  for (const category of CATEGORIES) {
    if (categoryCounts[category] === 0) errors.push(`Catalog has no ${category} plans`);
  }
  for (const provider of providers ?? []) {
    const count = (plans ?? []).filter((plan) => plan.providerId === provider.id).length;
    if (count === 0 && (provider.status ?? "active") === "active") warnings.push(`Active provider ${provider.id} has no catalogued plans`);
  }
  return { errors, warnings };
}

export interface PickLike { planId: string; label: string; kicker: string; reason: string }
export interface GuideLike { slug: string; title: string; excerpt: string; sections: { heading: string; paragraphs?: string[]; bullets?: string[]; steps?: string[] }[]; relatedPlanIds: string[] }

export function validateEditorial(catalog: Catalog, picks: PickLike[], guides: GuideLike[]): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  const planIds = new Set(catalog.plans.map((plan: Plan) => plan.id));
  const seenPicks = new Set<string>();
  if (picks.length === 0) warnings.push("No editors' picks configured");
  if (picks.length > 4) errors.push("Home page is designed for at most four editors' picks");
  for (const pick of picks) {
    if (!planIds.has(pick.planId)) errors.push(`Editor pick references unknown plan ${pick.planId}`);
    if (seenPicks.has(pick.planId)) errors.push(`Duplicate editor pick for ${pick.planId}`);
    seenPicks.add(pick.planId);
    for (const field of ["label", "kicker", "reason"] as const) {
      if (!pick[field]?.trim()) errors.push(`Editor pick ${pick.planId} is missing ${field}`);
    }
  }
  const slugs = new Set<string>();
  for (const guide of guides) {
    if (!guide.slug || !SLUG.test(guide.slug) || slugs.has(guide.slug)) errors.push(`Invalid or duplicate guide slug: ${guide.slug}`);
    slugs.add(guide.slug);
    for (const field of ["title", "excerpt"] as const) {
      if (!guide[field]?.trim()) errors.push(`Guide ${guide.slug} is missing ${field}`);
    }
    if (!Array.isArray(guide.sections) || guide.sections.length < 4) errors.push(`Guide ${guide.slug} needs at least four sections`);
    const headings = new Set<string>();
    for (const section of guide.sections) {
      if (!section.heading?.trim()) errors.push(`Guide ${guide.slug} has a section without a heading`);
      if (headings.has(section.heading)) errors.push(`Guide ${guide.slug} has duplicate heading ${section.heading}`);
      headings.add(section.heading);
      if (!section.paragraphs?.length && !section.bullets?.length && !section.steps?.length) errors.push(`Guide ${guide.slug} section '${section.heading}' has no content`);
    }
    for (const planId of guide.relatedPlanIds) {
      if (!planIds.has(planId)) errors.push(`Guide ${guide.slug} references unknown plan ${planId}`);
    }
  }
  return { errors, warnings };
}
