import fs from "node:fs";
import path from "node:path";
import {
  DATA_GB_OVERRIDES, DATA_SHORT_OVERRIDES, DATA_UNLIMITED_OVERRIDES, EXCLUDED_PLAN_PROVIDER_IDS, FEATURED_IDS, KNOWN_5G_PROVIDERS, META, MOBILE_NETWORK_BY_PROVIDER, NETWORKS, NOTE_OVERRIDES, PRICE_NOTE_OVERRIDES, PROVIDERS, PROVIDER_NAME_TO_ID, TAGLINE_OVERRIDES,
} from "./catalog-config.mjs";

const RAW_DIR = "research/raw";
function readRaw(file) {
  const full = path.join(RAW_DIR, file);
  return fs.existsSync(full) ? JSON.parse(fs.readFileSync(full, "utf8")) : null;
}
const fiberResearch = readRaw("fiber-research.json");
const dnbResearch = readRaw("mobile-dnb.json");
const uResearch = readRaw("mobile-umobile.json");
const mvnoResearch = readRaw("mobile-mvno.json");

const CATEGORY_ORDER = { prepaid: 0, postpaid: 1, home5g: 2, fibre: 3 };
const CATEGORY_LABEL = { prepaid: "prepaid", postpaid: "postpaid", home5g: "5G home broadband", fibre: "fibre" };
const providerById = new Map(PROVIDERS.map((provider) => [provider.id, provider]));
const networkById = new Map(NETWORKS.map((network) => [network.id, network]));
const skipped = [];

const rm = (value) => `RM${Number.isInteger(value) ? value : value.toFixed(2)}`;
const speed = (mbps) => (mbps >= 1000 ? `${mbps / 1000}Gbps` : `${mbps}Mbps`);
const slugify = (value) => String(value).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const cleanText = (value) => String(value ?? "").replace(/\s+/g, " ").trim();
const unique = (items) => [...new Set(items.map(cleanText).filter(Boolean))];

function resolveProviderId(raw) {
  if (raw.providerId && providerById.has(raw.providerId)) return raw.providerId;
  const name = raw.provider ?? raw.providerName ?? raw.brand ?? "";
  return PROVIDER_NAME_TO_ID[name] ?? slugify(name);
}

function contractText(months) {
  if (months === null || months === undefined) return "contract length not stated";
  if (months === 0) return "no lock-in";
  return `${months}-month contract`;
}

function deriveUnlimited(dataGb, dataSummary, category) {
  if (typeof dataGb === "number") return false;
  const text = String(dataSummary ?? "");
  if (/not stated|not explicitly|not confirmed|cap not stated|no data cap/i.test(text)) return false;
  if (!/unlimited|uncapped/i.test(text)) return false;
  return true;
}

function deriveDataShort(plan) {
  const summary = plan.dataSummary;
  const gb = plan.dataGb;
  if (plan.category === "fibre") return plan.dataUnlimited ? "Unlimited" : "Cap not stated";
  if (typeof gb === "number") {
    let short = `${gb}GB`;
    if (/bonus/i.test(summary)) short += " incl. bonus";
    else if ((/FUP|fair usage/i.test(summary)) && !/no fup/i.test(summary)) short += " FUP";
    const hasThrottle = /FUP|fair usage|speeds? up to|at up to|at \d+Mbps/i.test(summary) && !/no fup/i.test(summary);
    const speedMatch = summary.match(/up to (\d+Mbps)/i) ?? summary.match(/at (\d+Mbps)/i);
    const fupContext = /FUP|fair usage/i.test(summary) && !/no fup/i.test(summary);
    if (speedMatch && (plan.category === "home5g" || (fupContext && /at (\d+Mbps)|speeds? up to/i.test(summary)) || /at (\d+Mbps)/i.test(summary))) short += ` · ${speedMatch[1]}`;
    return short;
  }
  if (plan.dataUnlimited) {
    if (/5G Advanced/i.test(summary)) {
      const fourG = summary.match(/(\d+GB) 4G/i)?.[1];
      return fourG ? `Uncapped 5G + ${fourG} 4G` : "Uncapped 5G Advanced";
    }
    if (/Unlimited 5G\/4G/i.test(summary)) {
      const cap = summary.match(/up to (\d+Mbps)/i)?.[1];
      if (cap) return `Unlimited · up to ${cap}`;
      return /fair usage|fup/i.test(summary) ? "Unlimited 5G/4G (FUP)" : "Unlimited 5G/4G";
    }
    if (/Uncapped 5G/i.test(summary)) return "Uncapped 5G";
    return "Unlimited data";
  }
  return "Check allowance";
}

function fibreWifi(providerId, plan) {
  const name = plan.name;
  const gbps = /1Gbps|2Gbps/i.test(name);
  if (providerId === "unifi") return gbps ? "WiFi 7 Combo Box" : "WiFi 6 Combo Box";
  if (providerId === "maxis") return gbps ? "WiFi 7 router included" : "WiFi 6 router included";
  if (providerId === "celcomdigi") {
    if (/100Mbps/.test(name)) return "WiFi 6 router included";
    if (/300Mbps/.test(name)) return "WiFi 7 router included";
    return "WiFi 7 router + mesh node";
  }
  if (providerId === "time") {
    if (/200Mbps/.test(name)) return "WiFi 6 router included";
    if (/2Gbps/.test(name)) return "High-performance router included";
    return "WiFi 7 router included";
  }
  if (providerId === "umobile") return "WiFi 6 router + ONU included";
  if (providerId === "viewqwest") return /300Mbps/.test(name) ? "WiFi 7 router included" : "2× WiFi 7 routers included";
  return "Check router terms";
}

function deriveHotspot(plan, providerId) {
  if (plan.category === "fibre") {
    const wifi = fibreWifi(providerId, plan);
    return { summary: wifi, short: wifi, included: true };
  }
  const summary = plan.hotspotSummary;
  if (plan.category === "home5g") {
    const owned = /own .*router|own router|bring your own|customer'?s own|purchased separately|router sold separately/i.test(summary);
    const optional = /router option|router\/mesh option|router or mesh/i.test(summary);
    if (!owned && !optional && /included/i.test(summary) && /router|wi-?fi|mifi/i.test(summary)) {
      let short = "Router included";
      if (/mesh/i.test(summary)) short = "Router + mesh included";
      else if (/mifi/i.test(summary)) short = "Router or MiFi included";
      else if (/wi-?fi 7/i.test(summary)) short = "WiFi 7 router included";
      else if (/wi-?fi 6/i.test(summary)) short = "WiFi 6 router included";
      return { summary, short, included: true };
    }
    if (/purchased separately|RM299/i.test(summary)) return { summary, short: "Router sold separately", included: false };
    if (/own .*router|own router|bring your own|customer'?s own/i.test(summary)) return { summary, short: "Bring your own router", included: false };
    if (optional) return { summary, short: "Router optional (bundle)", included: false };
    return { summary, short: "Check router terms", included: false };
  }
  if (/^(not specified|not stated)/i.test(summary)) return { summary, short: "Not stated", included: false };
  const gb = summary.match(/(\d+GB)(?: high-speed)? hotspot/i)?.[1];
  if (gb) return { summary, short: `${gb} hotspot`, included: true };
  if (/full hotspot|shared hotspot|shared with (?:the )?high-speed quota|shared with base quota|shared from (?:the )?(?:base|main|plan) (?:data )?quota|drawn from .*data bucket|drawn from (?:the )?principal/i.test(summary)) {
    return { summary, short: "Shared from quota", included: true };
  }
  const included = /hotspot included|hotspot enabled|hotspot-enabled|hotspot available|hotspot allowed|hotspot usage allowed|unlimited hotspot|unlimited calls with hotspot|hotspot sharing/i.test(summary) && !/^n\/a/i.test(summary);
  if (!included) return { summary, short: "Check terms", included: false };
  const fromQuota = /deducted|counts within|counts toward|from quota|from the main data bucket|drawn from/i.test(summary);
  const upTo = summary.match(/up to (\d+GB)/i)?.[1];
  if (upTo && !fromQuota) return { summary, short: `${upTo} hotspot`, included: true };
  return { summary, short: fromQuota ? "Included (from quota)" : "Included", included: true };
}

function deriveCalls(plan) {
  if (plan.category === "fibre") return { summary: "Not applicable — home broadband", short: "N/A", included: false };
  if (plan.category === "home5g") return { summary: plan.callsSummary || "Not applicable — home broadband", short: "N/A", included: false };
  const summary = plan.callsSummary || "Not stated";
  if (/free local calls/i.test(summary)) return { summary, short: "Local calls included", included: true };
  const included = /unlimited [a-z ]*calls?|unlimited.*calls|calls.*unlimited|unlimited hd calls/i.test(summary) && !/not stated|^n\/a|no calls/i.test(summary);
  if (!included) return { summary, short: "Not included", included: false };
  let short = "Unlimited calls";
  if (/\*/.test(summary)) short += "*";
  const smsIncluded = /unlimited[^.;]*sms|calls?\s*(?:&|and)\s*sms|unlimited hd calls & sms|;\s*\d*\s*sms\b/i.test(summary) && !/RM0\.\d+|pay-per-use|no SMS/i.test(summary);
  if (smsIncluded) short = "Calls + SMS";
  return { summary, short, included: true };
}

const FORCE_ROAMING_TRUE = new Set(["tunetalk-epik-plus-28", "tunetalk-epik-plus-35", "onexox-postpaid-y38", "onexox-postpaid-y48", "onexox-postpaid-b88", "cmlink-350gb-monthly"]);
function deriveRoaming(plan) {
  if (plan.category === "fibre") return { summary: "Not applicable — home broadband", included: false };
  if (plan.category === "home5g") return { summary: plan.roamingSummary || "Not applicable — home broadband", included: false };
  const summary = plan.roamingSummary || "Not stated";
  if (FORCE_ROAMING_TRUE.has(plan.id)) return { summary, included: true };
  if (/not included|not stated|not listed|not applicable|^n\/a|no standard roaming|no roaming data|no free roaming|no bundled roaming|inconsistent|not a plan perk/i.test(summary)) return { summary, included: false };
  const included = /roaming included|roaming.*included|free unlimited roaming|free international roaming|free .*roaming|data usable in|free global e-roaming|roam as home|china travel esim|countries,? \d+gb roaming|includes 1-month free global e-roaming/i.test(summary);
  return { summary, included };
}

function cleanPerks(perks, category) {
  let list = unique(Array.isArray(perks) ? perks : []);
  if (list.length === 0) list = [category === "fibre" ? "Home fibre broadband" : "Listed on the provider plan page"];
  if (category === "fibre") {
    const priority = (perk) => {
      if (/router|wifi|wi-fi|mesh|combo box/i.test(perk)) return 1;
      if (/install/i.test(perk)) return 2;
      if (/unlimited/i.test(perk)) return 3;
      if (/roam|travel|esim|sooka|viu|prime|stream/i.test(perk)) return 4;
      if (/support|guarantee|restoration|return/i.test(perk)) return 5;
      return 10;
    };
    list = list.map((perk, index) => ({ perk, index })).sort((a, b) => priority(a.perk) - priority(b.perk) || a.index - b.index).map((item) => item.perk);
  }
  return list;
}

function deriveBestFor(plan) {
  const tags = [];
  if (plan.category === "fibre") {
    if ((plan.downloadMbps ?? 0) >= 1000) tags.push("Large households", "4K/8K streaming");
    else if ((plan.downloadMbps ?? 0) >= 500) tags.push("Families", "Work from home");
    else tags.push("Everyday streaming", "Small households");
    if ((plan.uploadMbps ?? 0) >= 500) tags.push("Heavy uploads");
  } else if (plan.category === "home5g") {
    if (plan.contractMonths === 0) tags.push("No lock-in", "Renters");
    else tags.push("No-fibre addresses", "Flexible setup");
    tags.push(plan.dataUnlimited ? "Heavy streaming" : "Light browsing");
  } else if (plan.category === "prepaid") {
    if ((plan.promoPrice ?? plan.price) <= 20) tags.push("Low-cost SIM");
    if (plan.dataUnlimited || (plan.dataGb ?? 0) >= 300) tags.push("Heavy data");
    if (plan.hotspotIncluded) tags.push("Hotspot users");
    if (plan.roamingIncluded) tags.push("Travellers");
    if (tags.length < 2) tags.push("Everyday use");
  } else {
    if (plan.dataUnlimited || (plan.dataGb ?? 0) >= 500) tags.push("Heavy data");
    if (plan.contractMonths === 0) tags.push("No lock-in");
    if (plan.roamingIncluded) tags.push("Travellers");
    if (plan.hotspotIncluded && !plan.roamingIncluded) tags.push("Hotspot users");
    if (tags.length < 2) tags.push("Everyday use");
  }
  return [...new Set(tags)].slice(0, 3);
}

function autoTagline(plan) {
  const price = rm(plan.promoPrice ?? plan.price);
  if (plan.category === "fibre") {
    const down = speed(plan.downloadMbps);
    const up = plan.uploadMbps ? ` / ${speed(plan.uploadMbps)} up` : " download";
    const term = plan.contractMonths === 0 ? "with no lock-in" : plan.contractMonths ? `on a ${plan.contractMonths}-month term` : "with the term to confirm";
    return `${down}${up} fibre ${term}.`;
  }
  if (plan.category === "home5g") {
    const term = plan.contractMonths === 0 ? "with no lock-in" : plan.contractMonths ? `on a ${plan.contractMonths}-month term` : "with flexible terms";
    return `${plan.dataShort} home internet ${term}.`;
  }
  if (plan.category === "prepaid") {
    return `${plan.dataShort} prepaid data at ${price}/month${plan.roamingIncluded ? " with roaming included" : ""}.`;
  }
  const term = plan.contractMonths === 0 ? ", no contract" : plan.contractMonths ? ` on a ${plan.contractMonths}-month term` : "";
  return `${plan.dataShort} postpaid data for ${price}/month${term}.`;
}

function autoDescription(plan, provider, network) {
  const standard = `${provider.name} lists ${plan.name} at ${rm(plan.price)}/month${plan.promoPrice ? `, with a current promotional price of ${rm(plan.promoPrice)}/month` : ""}.`;
  if (plan.category === "fibre") {
    const upload = plan.uploadMbps ? `with ${speed(plan.uploadMbps)} upload` : "with upload speed not published on the page reviewed";
    return `${standard} It is a ${speed(plan.downloadMbps)} download fibre plan ${upload} and a ${contractText(plan.contractMonths)}. The plan advertises ${cleanText(plan.dataSummary).replace(/\.$/, "")}. Home Wi-Fi: ${plan.hotspotSummary}.`;
  }
  return `${standard} It is a ${CATEGORY_LABEL[plan.category]} plan on ${network.name}. It includes ${cleanText(plan.dataSummary).replace(/\.$/, "")}. Hotspot: ${cleanText(plan.hotspotSummary).replace(/\.$/, "")}. Calls: ${cleanText(plan.callsSummary).replace(/\.$/, "")}. Contract: ${contractText(plan.contractMonths)}.`;
}

function buildNotes(plan) {
  const notes = [];
  if (NOTE_OVERRIDES[plan.id]) notes.push(NOTE_OVERRIDES[plan.id]);
  if (plan.contractMonths === null && plan.category !== "fibre") notes.push("Contract length is not stated on the official plan page reviewed; confirm before signing up.");
  if (plan.contractMonths === null && plan.category === "fibre") notes.push("The plan-specific contract length is not stated on the page reviewed; confirm the term at sign-up.");
  if (plan.category === "fibre" && plan.uploadMbps === null) notes.push("Upload speed is not published on the provider plan page reviewed.");
  if (plan.confidence === "needs-review") notes.push("This tier appears only in an FAQ or secondary source; confirm availability and terms with the provider before relying on it.");
  return notes.length ? notes.join(" ") : undefined;
}

function normalizePlan(raw, sourceKind) {
  const id = raw.id || slugify(`${raw.provider}-${raw.name}`);
  const providerId = resolveProviderId(raw);
  const provider = providerById.get(providerId);
  if (!provider) { skipped.push({ id, reason: `no provider profile for ${raw.provider ?? raw.providerId}` }); return null; }
  if (EXCLUDED_PLAN_PROVIDER_IDS.has(providerId)) { skipped.push({ id, reason: "provider profile only; plans intentionally not catalogued" }); return null; }
  const category = raw.category === "fibre" || sourceKind === "fibre" ? "fibre" : raw.category;
  if (!(category in CATEGORY_ORDER)) { skipped.push({ id, reason: `unknown category ${category}` }); return null; }
  if (typeof raw.price !== "number" || !Number.isFinite(raw.price) || raw.price <= 0) { skipped.push({ id, reason: "no verified positive price" }); return null; }
  const promoPrice = typeof raw.promoPrice === "number" && raw.promoPrice > 0 && raw.promoPrice < raw.price ? raw.promoPrice : null;
  const contractMonths = raw.contractMonths === null || raw.contractMonths === undefined ? null : Number(raw.contractMonths);
  const dataGb = DATA_GB_OVERRIDES[id] ?? (typeof raw.dataGb === "number" && raw.dataGb > 0 ? raw.dataGb : null);
  const dataSummary = cleanText(raw.dataSummary) || "Not stated";
  const derivedUnlimited = deriveUnlimited(dataGb, dataSummary, category);
  const dataUnlimited = Object.prototype.hasOwnProperty.call(DATA_UNLIMITED_OVERRIDES, id) ? DATA_UNLIMITED_OVERRIDES[id] : derivedUnlimited;
  const networkId = category === "fibre" ? "fibre" : (raw.networkId && networkById.has(raw.networkId) ? raw.networkId : MOBILE_NETWORK_BY_PROVIDER[providerId] ?? "dnb-5g");
  const network = networkById.get(networkId);
  const plan = {
    id, providerId, category, name: cleanText(raw.name), price: raw.price, promoPrice: promoPrice ?? undefined,
    priceNote: promoPrice ? (PRICE_NOTE_OVERRIDES[id] ?? shorten(raw.promoNote) ?? "Promotional price listed by the provider.") : undefined,
    dataSummary, dataGb, dataUnlimited,
  };
  plan.hotspotSummary = cleanText(raw.hotspotSummary) || "Not stated";
  plan.callsSummary = cleanText(raw.callsSummary) || "Not stated";
  plan.roamingSummary = cleanText(raw.roamingSummary) || "Not stated";
  if (category === "fibre") {
    plan.downloadMbps = typeof raw.downloadMbps === "number" ? raw.downloadMbps : null;
    plan.uploadMbps = typeof raw.uploadMbps === "number" && raw.uploadMbps > 0 ? raw.uploadMbps : null;
    if (!plan.downloadMbps) { skipped.push({ id, reason: "fibre plan missing download speed" }); return null; }
  }
  const hotspot = deriveHotspot(plan, providerId);
  plan.hotspotSummary = hotspot.summary;
  plan.hotspotShort = hotspot.short;
  plan.hotspotIncluded = hotspot.included;
  const calls = deriveCalls(plan);
  plan.callsSummary = calls.summary;
  plan.callsShort = calls.short;
  plan.callsIncluded = calls.included;
  const roaming = deriveRoaming(plan);
  plan.roamingSummary = roaming.summary;
  plan.roamingIncluded = roaming.included;
  plan.dataShort = DATA_SHORT_OVERRIDES[id] ?? deriveDataShort(plan);
  plan.perks = cleanPerks(raw.perks, category);
  plan.contractMonths = contractMonths;
  plan.networkId = networkId;
  plan.is5g = category === "fibre" ? false : typeof raw.is5g === "boolean" ? raw.is5g : (KNOWN_5G_PROVIDERS.has(providerId) || /5g/i.test(`${plan.name} ${dataSummary} ${raw.network ?? ""}`));
  plan.tagline = TAGLINE_OVERRIDES[id] ?? autoTagline(plan);
  plan.description = autoDescription(plan, provider, network);
  plan.bestFor = deriveBestFor(plan);
  plan.sourceUrl = raw.sourceUrl;
  plan.confidence = ["verified-official", "supplied-lead", "needs-review"].includes(raw.confidence) ? raw.confidence : "supplied-lead";
  plan.notes = buildNotes(plan);
  if (FEATURED_IDS.has(id)) plan.featured = true;
  // Remove undefined optional keys for a clean JSON artifact.
  for (const key of Object.keys(plan)) if (plan[key] === undefined) delete plan[key];
  return plan;
}

function shorten(text, max = 150) {
  if (!text) return null;
  const value = cleanText(text);
  const sentence = value.match(/^(.{20,}?[.!?])(?:\s|$)/)?.[1];
  if (sentence && sentence.length <= max) return sentence;
  if (value.length <= max) return value;
  return `${value.slice(0, max - 1).trimEnd()}…`;
}

const rawPlans = [];
if (fiberResearch) for (const plan of fiberResearch.plans) rawPlans.push({ raw: plan, kind: "fibre" });
if (dnbResearch) for (const plan of dnbResearch.plans) rawPlans.push({ raw: plan, kind: "mobile" });
if (uResearch) for (const plan of uResearch.plans) rawPlans.push({ raw: plan, kind: plan.category === "fibre" ? "fibre" : "mobile" });
if (mvnoResearch) for (const plan of mvnoResearch.plans ?? []) rawPlans.push({ raw: plan, kind: plan.category === "fibre" ? "fibre" : "mobile" });

const plans = [];
const seenIds = new Set();
for (const { raw, kind } of rawPlans) {
  const plan = normalizePlan(raw, kind);
  if (!plan) continue;
  if (seenIds.has(plan.id)) { skipped.push({ id: plan.id, reason: "duplicate plan id" }); continue; }
  seenIds.add(plan.id);
  plans.push(plan);
}
const providerOrder = new Map(PROVIDERS.map((provider, index) => [provider.id, index]));
plans.sort((a, b) => (providerOrder.get(a.providerId) ?? 999) - (providerOrder.get(b.providerId) ?? 999) || CATEGORY_ORDER[a.category] - CATEGORY_ORDER[b.category] || (a.promoPrice ?? a.price) - (b.promoPrice ?? b.price) || a.name.localeCompare(b.name));

const providers = PROVIDERS.map((provider) => ({
  id: provider.id, name: provider.name, logoText: provider.logoText, color: provider.color, softColor: provider.softColor,
  kind: provider.kind, typeLabel: provider.typeLabel, networkIds: provider.networkIds, tagline: provider.tagline,
  description: provider.description, officialUrl: provider.officialUrl, highlights: provider.highlights, coverageNote: provider.coverageNote, sources: provider.sources,
}));
const networks = NETWORKS.map((network) => ({ ...network, brands: providers.filter((provider) => provider.networkIds.includes(network.id)).map((provider) => provider.id) }));
const catalog = { meta: META, networks, providers, plans };
fs.mkdirSync("src/data", { recursive: true });
fs.writeFileSync("src/data/catalog.json", `${JSON.stringify(catalog, null, 2)}\n`);

const counts = Object.fromEntries(Object.keys(CATEGORY_ORDER).map((category) => [category, plans.filter((plan) => plan.category === category).length]));
const byProvider = Object.fromEntries(providers.map((provider) => [provider.name, plans.filter((plan) => plan.providerId === provider.id).length]).filter(([, count]) => count > 0));
console.log(`Built src/data/catalog.json: ${plans.length} plans, ${providers.length} providers, ${networks.length} networks`);
console.log(`Categories: ${JSON.stringify(counts)}`);
console.log(`Plans by provider: ${JSON.stringify(byProvider)}`);
if (skipped.length) { console.log(`Skipped ${skipped.length} research rows:`); for (const item of skipped) console.log(`  - ${item.id}: ${item.reason}`); }
console.log("Source bundles used:", [fiberResearch && "fibre", dnbResearch && "mobile-dnb", uResearch && "mobile-u", mvnoResearch && "mobile-mvno"].filter(Boolean).join(", "));
