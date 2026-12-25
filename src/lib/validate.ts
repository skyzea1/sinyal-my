import { CATEGORIES, CONFIDENCE_LEVELS, type Catalog, type Plan } from "./types";

export interface ValidationResult {
  errors: string[];
  warnings: string[];
}

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const HEX = /^#[0-9a-fA-F]{6}$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;

function isHttpsUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && Boolean(url.hostname) && !url.hostname.endsWith("example.com");
  } catch {
    return false;
  }
}

export function validateCatalog(catalog: Catalog): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  const { meta, networks, providers, plans } = catalog;

  if (!meta?.siteName) errors.push("meta.siteName is required");
  if (!meta?.lastReviewed || !DATE.test(meta.lastReviewed)) errors.push("meta.lastReviewed must be an ISO date (YYYY-MM-DD)");
  if (!meta?.updateLabel) errors.push("meta.updateLabel is required");
  if (meta?.currency !== "MYR") errors.push("meta.currency must be MYR");

  const networkIds = new Set<string>();
  for (const network of networks) {
    if (!network.id || networkIds.has(network.id)) errors.push(`Duplicate or missing network id: ${network.id}`);
    networkIds.add(network.id);
    for (const field of ["name", "shortName", "operator", "technology", "summary", "description"] as const) {
      if (!network[field]) errors.push(`Network ${network.id} is missing ${field}`);
    }
    if (!HEX.test(network.color) || !HEX.test(network.softColor)) errors.push(`Network ${network.id} has an invalid colour`);
    if (!Array.isArray(network.facts) || network.facts.length === 0) warnings.push(`Network ${network.id} has no facts`);
  }

  const providerIds = new Set<string>();
  for (const provider of providers) {
    if (!provider.id || !SLUG.test(provider.id) || providerIds.has(provider.id)) errors.push(`Invalid or duplicate provider id: ${provider.id}`);
    providerIds.add(provider.id);
    for (const field of ["name", "logoText", "typeLabel", "tagline", "description", "coverageNote"] as const) {
      if (!provider[field]) errors.push(`Provider ${provider.id} is missing ${field}`);
    }
    if (!HEX.test(provider.color) || !HEX.test(provider.softColor)) errors.push(`Provider ${provider.id} has an invalid colour`);
    if (!["mno", "mvno", "fibre"].includes(provider.kind)) errors.push(`Provider ${provider.id} has an invalid kind`);
    if (!isHttpsUrl(provider.officialUrl)) errors.push(`Provider ${provider.id} has an invalid officialUrl: ${provider.officialUrl}`);
    if (!provider.networkIds.length) errors.push(`Provider ${provider.id} must reference at least one network`);
    if (!provider.highlights.length) errors.push(`Provider ${provider.id} needs at least one highlight`);
    if (!provider.sources.length) errors.push(`Provider ${provider.id} needs at least one source`);
    for (const networkId of provider.networkIds) {
      if (!networkIds.has(networkId)) errors.push(`Provider ${provider.id} references unknown network ${networkId}`);
    }
    for (const source of provider.sources) {
      if (!isHttpsUrl(source.url)) errors.push(`Provider ${provider.id} has invalid source URL: ${source.url}`);
    }
  }
  for (const network of networks) {
    for (const brandId of network.brands) {
      if (!providerIds.has(brandId)) errors.push(`Network ${network.id} references unknown brand ${brandId}`);
    }
  }

  const planIds = new Set<string>();
  const categoryCounts = Object.fromEntries(CATEGORIES.map((category) => [category, 0])) as Record<string, number>;
  for (const plan of plans) {
    const where = `Plan ${plan.id || "(missing id)"}`;
    if (!plan.id || !SLUG.test(plan.id)) errors.push(`${where} has an invalid slug id`);
    if (planIds.has(plan.id)) errors.push(`Duplicate plan id: ${plan.id}`);
    planIds.add(plan.id);
    const provider = providers.find((item) => item.id === plan.providerId);
    if (!provider) errors.push(`${where} references unknown provider ${plan.providerId}`);
    if (!networkIds.has(plan.networkId)) errors.push(`${where} references unknown network ${plan.networkId}`);
    if (provider && !provider.networkIds.includes(plan.networkId)) errors.push(`${where} network ${plan.networkId} is not listed on provider ${provider.id}`);
    if (!(CATEGORIES as readonly string[]).includes(plan.category)) errors.push(`${where} has an invalid category ${plan.category}`);
    else categoryCounts[plan.category] += 1;
    if (!(CONFIDENCE_LEVELS as readonly string[]).includes(plan.confidence)) errors.push(`${where} has an invalid confidence ${plan.confidence}`);
    if (!Number.isFinite(plan.price) || plan.price <= 0) errors.push(`${where} must have a positive price`);
    if (plan.promoPrice !== undefined && plan.promoPrice !== null) {
      if (!Number.isFinite(plan.promoPrice) || plan.promoPrice <= 0) errors.push(`${where} has an invalid promoPrice`);
      if (plan.promoPrice >= plan.price) errors.push(`${where} promoPrice should be lower than the standard price`);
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
      if (plan.contractMonths === null) warnings.push(`${where} has a fibre contract term that still needs confirmation`);
    } else {
      if (plan.networkId === "fibre") errors.push(`${where} is not fibre but uses networkId 'fibre'`);
      if (plan.category === "home5g" && !plan.is5g) errors.push(`${where} is 5G home broadband and must be marked is5g`);
    }
  }
  for (const category of CATEGORIES) {
    if (categoryCounts[category] === 0) errors.push(`Catalog has no ${category} plans`);
  }

  for (const provider of providers) {
    const count = plans.filter((plan) => plan.providerId === provider.id).length;
    if (count === 0) warnings.push(`Provider ${provider.id} has a profile but no catalogued plans`);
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
