import fs from "node:fs";
import path from "node:path";
import { PROVIDER_LOGO_FILES, PROVIDER_TNC } from "./provider-tnc.mjs";
import {
  CLOSED_PROVIDERS, CONTRACT_OVERRIDES, DATA_GB_OVERRIDES, DATA_SHORT_OVERRIDES, DATA_UNLIMITED_OVERRIDES, ESIM_PROVIDERS, EXCLUDED_PLAN_PROVIDER_IDS, FEATURED_IDS, HOTSPOT_OVERRIDES, KNOWN_5G_PROVIDERS, META, MOBILE_NETWORK_BY_PROVIDER, NETWORKS, NOTE_OVERRIDES, PRICE_NOTE_OVERRIDES, PROMO_MONTHS_OVERRIDES, PROVIDERS, PROVIDER_NAME_TO_ID, TAGLINE_OVERRIDES, UPLOAD_MBPS_OVERRIDES,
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
const updatesResearch = readRaw("updates-2026-12.json");

const CATEGORY_ORDER = { prepaid: 0, postpaid: 1, home5g: 2, fibre: 3 };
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
  if (months === 0) return "no contract";
  return `${months}-month contract`;
}

function deriveUnlimited(dataGb, dataSummary) {
  if (typeof dataGb === "number") return false;
  const text = String(dataSummary ?? "");
  if (/not stated|not explicitly|not confirmed|cap not stated|no data cap|365 days of active|active prepaid sim validity|pure 365-day/i.test(text)) return false;
  if (!/unlimited|uncapped/i.test(text)) return false;
  return true;
}

function deriveDataShort(plan) {
  if (DATA_SHORT_OVERRIDES[plan.id]) return DATA_SHORT_OVERRIDES[plan.id];
  const summary = plan.dataSummary;
  const gb = plan.dataGb;
  if (plan.category === "fibre") return plan.dataUnlimited ? "Unlimited" : "Unlimited data";
  if (typeof gb === "number") {
    let short = `${gb >= 1000 ? gb.toLocaleString("en-MY") : gb}GB`;
    if (/bonus/i.test(summary)) short += " incl. bonus";
    else if ((/FUP|fair usage/i.test(summary)) && !/no fup/i.test(summary)) short += " FUP";
    const speedMatch = summary.match(/up to (\d+Mbps)/i) ?? summary.match(/at (\d+Mbps)/i);
    const fupContext = /FUP|fair usage/i.test(summary) && !/no fup/i.test(summary);
    if (speedMatch && (plan.category === "home5g" || (fupContext && /at (\d+Mbps)|speeds? up to/i.test(summary)) || /at (\d+Mbps)/i.test(summary))) short += ` · ${speedMatch[1]}`;
    return short;
  }
  if (plan.dataUnlimited) {
    if (/5G Advanced/i.test(summary)) {
      const fourG = summary.match(/(\d+GB) 4G/i)?.[1];
      return fourG ? `Uncapped 5G + ${fourG} 4G` : "Uncapped 5G-A";
    }
    if (/Unlimited 5G\/4G/i.test(summary)) {
      const cap = summary.match(/up to (\d+Mbps)/i)?.[1];
      if (cap) return `Unlimited · ${cap}`;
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
  if (providerId === "unifi") return gbps ? "Wi-Fi 7 Combo Box" : "Wi-Fi 6 Combo Box";
  if (providerId === "maxis") return gbps ? "Wi-Fi 7 Router" : "Wi-Fi 6 Router";
  if (providerId === "celcomdigi") {
    if (/100Mbps/.test(name)) return "Wi-Fi 6 Router";
    if (/300Mbps/.test(name)) return "Wi-Fi 7 Router";
    return "Wi-Fi 7 Router + Mesh";
  }
  if (providerId === "time") {
    if (/200Mbps/.test(name)) return "Wi-Fi 6 Router";
    if (/2Gbps/.test(name)) return "Multi-Gig Wi-Fi 7 Router";
    return "Wi-Fi 7 Router";
  }
  if (providerId === "umobile") return "Wi-Fi 6 Router + ONU";
  if (providerId === "astro") return "Wi-Fi 6 Router";
  if (providerId === "allo") return /1Gbps/i.test(name) ? "Wi-Fi 6 Mesh Set" : "Wi-Fi 6 Router + ONU";
  if (providerId === "viewqwest") return /300Mbps/.test(name) ? "Wi-Fi 7 Router" : "2× Wi-Fi 7 Routers";
  return "Router included";
}

function deriveHotspot(plan, providerId) {
  if (HOTSPOT_OVERRIDES[plan.id]) return HOTSPOT_OVERRIDES[plan.id];
  if (plan.category === "fibre") {
    const wifi = fibreWifi(providerId, plan);
    return { summary: `${wifi} included`, short: wifi, included: true };
  }
  const summary = plan.hotspotSummary;
  if (plan.category === "home5g") {
    if (providerId === "starlink") return { summary, short: "Gen 3 Kit (RM1,600)", included: false };
    const owned = /own .*router|own router|bring your own|customer'?s own|purchased separately|router sold separately/i.test(summary);
    const optional = /router option|router\/mesh option|router or mesh/i.test(summary);
    if (!owned && !optional && /included/i.test(summary) && /router|wi-?fi|mifi/i.test(summary)) {
      let short = "5G Router included";
      if (/mesh/i.test(summary)) short = "5G Router + Mesh";
      else if (/mifi/i.test(summary)) short = "5G Router or MiFi";
      else if (/wi-?fi 7/i.test(summary)) short = "Wi-Fi 7 5G Router";
      else if (/wi-?fi 6/i.test(summary)) short = "Wi-Fi 6 5G Router";
      return { summary, short, included: true };
    }
    if (/purchased separately|RM299/i.test(summary)) return { summary, short: "Router RM299", included: false };
    if (/own .*router|own router|bring your own|customer'?s own/i.test(summary)) return { summary, short: "BYO 5G Router", included: false };
    if (optional) return { summary, short: "Router bundle option", included: true };
    return { summary, short: "5G Router bundle", included: true };
  }
  if (/^(not specified|not stated)/i.test(summary)) return { summary, short: "Check terms", included: false };
  const gb = summary.match(/(\d+GB)(?: high-speed)? hotspot/i)?.[1];
  if (gb) return { summary, short: `${gb} hotspot`, included: true };
  if (/full hotspot|shared hotspot|shared with (?:the )?high-speed quota|shared with base quota|shared from (?:the )?(?:base|main|plan) (?:data )?quota|drawn from .*data bucket|drawn from (?:the )?principal/i.test(summary)) {
    return { summary, short: "Shared from quota", included: true };
  }
  const included = /hotspot included|hotspot enabled|hotspot-enabled|hotspot available|hotspot allowed|hotspot usage allowed|unlimited hotspot|unlimited calls with hotspot|hotspot sharing|allowed on/i.test(summary) && !/^n\/a/i.test(summary);
  if (!included) return { summary, short: "Check terms", included: false };
  const fromQuota = /deducted|counts within|counts toward|from quota|from the main data bucket|drawn from/i.test(summary);
  const upTo = summary.match(/up to (\d+GB)/i)?.[1];
  if (upTo && !fromQuota) return { summary, short: `${upTo} hotspot`, included: true };
  return { summary, short: fromQuota ? "Shared from quota" : "Hotspot included", included: true };
}

function deriveCalls(plan) {
  if (plan.category === "fibre" || plan.category === "home5g") {
    return { summary: "Not applicable — home broadband", short: "N/A", included: false };
  }
  const summary = plan.callsSummary || "Not stated";
  const minsMatch = summary.match(/(\d[\d,]*)\s*(?:minutes|mins)/i);
  if (minsMatch && !/unlimited/i.test(summary)) {
    return { summary, short: `${minsMatch[1]} mins calls`, included: true };
  }
  if (/free local calls/i.test(summary)) return { summary, short: "Free local calls", included: true };
  const included = /unlimited [a-z ]*calls?|unlimited.*calls|calls.*unlimited|unlimited hd calls/i.test(summary) && !/not stated|^n\/a|no calls|pay-per-use/i.test(summary);
  if (!included) return { summary, short: "Pay-per-use calls", included: false };
  let short = "Unlimited calls";
  if (/unlimited[^.;]*sms|calls?\s*(?:&|and)\s*sms|unlimited hd calls & sms/i.test(summary)) short = "Unlimited calls & SMS";
  return { summary, short, included: true };
}

function deriveRoaming(plan) {
  if (plan.category === "fibre" || plan.category === "home5g") {
    return { summary: plan.roamingSummary || "Not applicable — fixed home broadband", included: false };
  }
  const summary = plan.roamingSummary || "Not included";
  const neg = /^not (stated|included|applicable)|^none|^n\/a|no bundled roaming|pay-per-use|optional (?:roaming )?passes|roaming passes available|not included in/i.test(summary);
  const included = !neg && /sg|th|id|singapore|thailand|indonesia|asean|worldwide|global|china|countries|roaming data|roam as home|free .*roaming|data usable in|13-country|60\+/i.test(summary);
  return { summary, included };
}

function deriveFiveGMode(raw, plan, providerId) {
  if (raw.fiveGMode) return raw.fiveGMode;
  if (plan.category === "fibre") return "Fibre FTTH";
  if (providerId === "starlink") return "LEO Satellite";
  if (!plan.is5g) return "4G Only";
  if (providerId === "umobile") {
    return /pro/i.test(plan.name) ? "5G-A SA" : "5G SA";
  }
  if (providerId === "yes") return "5G-A (DNB)";
  if (providerId === "unifi" || providerId === "eastel" || providerId === "vibe") return "5G NSA";
  if (providerId === "celcomdigi" || providerId === "maxis" || providerId === "hotlink" || providerId === "spark") return "5G-A (DNB)";
  return "5G Ready";
}

function deriveRouterPolicy(raw, plan, providerId) {
  if (raw.routerPolicy) return raw.routerPolicy;
  if (plan.category === "fibre") return "Fixed Fibre ONT/Router";
  if (providerId === "starlink") return "Satellite Kit Required";
  if (plan.category === "home5g") {
    return /own .*router|bring your own|sim[- ]only/i.test(`${plan.name} ${plan.hotspotSummary}`)
      ? "SIM-Only (BYO Router)"
      : "Dedicated Router Bundle";
  }
  if (providerId === "eastel") return "Router / MiFi Allowed";
  if (providerId === "umobile") return "Phone Only (No Router)";
  return "Phone Hotspot Only";
}

function deriveRegion(raw, plan) {
  if (raw.region) return raw.region;
  if (/borneo|sabah|sarawak|labuan/i.test(`${plan.name} ${plan.dataSummary} ${plan.notes ?? ""}`)) return "Sabah, Sarawak & Labuan";
  if (/peninsula/i.test(`${plan.dataSummary} ${plan.notes ?? ""}`)) return "Peninsular";
  if (plan.category === "fibre") return "Selected Fibre Areas";
  return "Nationwide";
}


function derivePostFupSpeed(plan, tnc) {
  const txt = `${plan.dataSummary} ${plan.notes ?? ""} ${plan.fupSummary ?? ""}`;
  if (plan.category === "fibre") return "No monthly data cap";
  if (plan.networkId === "satellite") return "Peak deprioritised (no hard cap)";
  if (plan.providerId === "yes" && (plan.dataUnlimited || /uncapped|no fup/i.test(txt))) return "No FUP throttle on 5G";
  if (plan.providerId === "celcomdigi" && plan.category === "postpaid" && plan.price >= 120 && plan.dataUnlimited) return "10Mbps after FUP";
  if (/64\s?kbps/i.test(txt) || plan.providerId === "redone") return "64kbps after quota";
  if (/512\s?kbps/i.test(txt)) return "512kbps after quota";
  if (/128\s?kbps|384\s?kbps/i.test(txt) || plan.providerId === "cmlink") return "128–384kbps after cap";
  if (plan.providerId === "spark") return "Quota-based (RM1/1GB booster)";
  if (plan.providerId === "tunetalk" && /epik/i.test(plan.name)) return "512kbps after quota";
  if (tnc?.postFupThrottle) return tnc.postFupThrottle.split("·")[0].trim();
  return "512kbps after FUP";
}

function deriveEtfNote(plan, tnc) {
  if (plan.id === "redone-home-5g-wifi-88") {
    return "24-month contract · RM450 early termination penalty (no plan downgrade during contract).";
  }
  if (plan.contractMonths === 0) {
    if (plan.billingCycle === "annual") return "No exit penalty · annual upfront fee is non-refundable once activated.";
    if (plan.networkId === "satellite") return "No contract (RM0 ETF) · 30-day hardware return window for full refund.";
    return "No contract · RM0 early termination fee (cancel or MNP port-out anytime).";
  }
  if (plan.category === "fibre") {
    if (plan.providerId === "unifi") return `${plan.contractMonths}-month MSP · ETF = remaining months × standard non-promo RRP (waived if relocating to unserved area with proof).`;
    if (plan.providerId === "time") return `${plan.contractMonths}-month contract · ETF = remaining months' fee or RM500 (whichever is higher); 30-day notice.`;
    if (plan.providerId === "astro") return `${plan.contractMonths}-month contract · prorated remaining months ETF (~RM106/mo standalone); RM212 if cancelling install <48h.`;
    if (plan.providerId === "allo") return `${plan.contractMonths}-month contract · RM500 minimum or remaining contract balance ETF.`;
    if (plan.providerId === "viewqwest") return `${plan.contractMonths}-month contract · full remaining service term fees (24h sign-up grace; 7–14 working days notice + ONT return).`;
    return `${plan.contractMonths}-month contract · ETF = remaining contract value / subsidised router balance.`;
  }
  return `${plan.contractMonths}-month contract · ${tnc?.etfPolicy ?? "early termination charges apply for remaining contract months."}`;
}

function deriveUpfrontFees(plan, tnc) {
  if (plan.id === "redone-home-5g-wifi-88") return "RM50 registration + RM200 advance (rebated RM20×10m); Malaysians 18+ only.";
  if (plan.billingCycle === "annual" && plan.annualPrice) return `RM${plan.annualPrice} paid upfront for 365 days (RM0 deposit).`;
  if (plan.networkId === "satellite") return "Starlink hardware kit purchase upfront (RM1,600–RM2,300) + first month service.";
  if (plan.category === "prepaid") return "RM0 deposit · pay monthly pass / SIM starter upfront.";
  if (plan.category === "fibre") return tnc?.depositPolicy ?? "RM0 Malaysian deposit · RM500 refundable deposit for non-Malaysians.";
  return tnc?.depositPolicy ?? "RM0 Malaysian deposit · advance payment or foreigner deposit may apply.";
}

function deriveTncHighlights(plan, tnc, postFupSpeed, etfNote) {
  const items = [];
  items.push(`Post-FUP / throttle rule: ${postFupSpeed}.`);
  if (plan.category === "fibre") {
    items.push("Unlimited monthly residential FTTH data — commercial resale or ISP sub-leasing prohibited under FUP.");
  } else if (plan.category === "home5g" && plan.networkId === "satellite") {
    items.push("Month-to-month satellite service with 30-day hardware return guarantee and 1–2 year limited warranty.");
  } else if (plan.category === "home5g") {
    if (plan.providerId === "umobile") items.push("Bundled U Home 5G routers are SIM-locked; SIM-only works in unlocked 5G routers. Booster: RM30 for +1,000GB.");
    else if (plan.providerId === "celcomdigi") items.push("1,000GB monthly FUP followed by 512kbps; P2P/torrent traffic management applies.");
    else if (plan.providerId === "redone") items.push("1,000GB monthly 5G/4G quota with TOZED S200A router; drops to 64kbps after quota.");
    else if (plan.providerId === "yes") items.push("Uncapped 5G data with no FUP speed throttle on 5G; SIM-only works in unlocked 5G routers.");
    else items.push(tnc?.routerRuleSummary ?? "Dedicated home wireless router SIM policy applies.");
  } else {
    if (plan.providerId === "redone") items.push("Voice FUP capped at 100 hours (6,000 mins)/month; RM10 reconnection fee; 2 working days' written termination notice.");
    else if (plan.providerId === "spark") items.push("100% eSIM-only (no physical SIM), pause/cancel anytime in-app; up to 5 eSIM lines per account; no ownership transfer.");
    else if (plan.providerId === "onexox") items.push("Explicit fixed-line / CPE router modem ban on standard mobile SIMs; Season Pass data carries forward.");
    else if (plan.providerId === "tonewow") items.push("Voice call FUP capped at 3,000 mins/month; OG plans split data 50/50 between high-speed and 20Mbps.");
    else if (plan.providerId === "tunetalk") items.push("Includes PA insurance on active Epik+ renewal; Epik+ 28 & 35 include free auto-connect Umrah & Hajj e-roaming.");
    else if (plan.providerId === "vibe" || plan.providerId === "eastel") items.push("Mandatory biometric MyKad/passport eKYC; MCMC cap max 5 prepaid SIMs (Malaysians) / max 2 SIMs (foreigners).");
    else if (plan.providerId === "unifi") items.push("P2P/torrent traffic may be throttled to 64kbps on mobile unlimited passes; 512kbps after FUP.");
    else items.push(tnc?.routerRuleSummary ?? "Personal smartphone & mobile hotspot use; fixed home router bypass prohibited under FUP.");
  }
  items.push(etfNote);
  if (tnc?.noticePeriod) items.push(`Cancellation & notice: ${tnc.noticePeriod}`);
  return items;
}

function deriveFupSummary(plan) {
  const txt = `${plan.dataSummary} ${plan.notes ?? ""}`;
  if (/no fup/i.test(txt) || (plan.providerId === "yes" && plan.dataUnlimited) || (plan.providerId === "tunetalk" && /epik/i.test(plan.name))) {
    return "No FUP on 5G";
  }
  if (plan.category === "fibre") return "Truly Unlimited";
  const tb = txt.match(/(\d[\d,]*GB|\dTB)\s*(?:monthly\s*)?FUP/i);
  if (tb) return `${tb[1]} FUP`;
  if (/fup|fair usage/i.test(txt)) return "FUP applies";
  if (plan.dataGb) return `${plan.dataGb}GB high-speed`;
  return "Standard terms";
}

function deriveLinesIncluded(raw, plan) {
  if (typeof raw.linesIncluded === "number") return raw.linesIncluded;
  if (/family 128/i.test(plan.name) && plan.providerId === "umobile") return 4;
  if (/family safe/i.test(plan.name)) return 2;
  if (/epik\+ family \(1200/i.test(plan.name)) return 5;
  if (/family 129|family netflix 130/i.test(plan.name)) return 2;
  if (/family 159|family netflix 160/i.test(plan.name)) return 3;
  if (/family 189|family netflix 190/i.test(plan.name)) return 4;
  return 1;
}

function shorten(text) {
  if (!text) return undefined;
  const clean = cleanText(text);
  return clean.length > 96 ? `${clean.slice(0, 93).trim()}…` : clean;
}

function cleanPerks(perks, category) {
  let list = unique(Array.isArray(perks) ? perks : []);
  if (list.length === 0) list = [category === "fibre" ? "Home fibre broadband" : "Listed on provider page"];
  return list.slice(0, 8);
}

function deriveBestFor(plan) {
  const tags = [];
  if (plan.billingCycle === "annual") {
    tags.push("Backup / OTP SIM", "365-day validity");
    if (plan.dataGb) tags.push("Annual data");
    return tags;
  }
  if (plan.networkId === "satellite") return ["Rural & East MY", "No fibre / 5G", "No lock-in"];
  if (plan.category === "fibre") {
    if ((plan.downloadMbps ?? 0) >= 1000) tags.push("Large households", "4K/8K & gaming");
    else if ((plan.downloadMbps ?? 0) >= 500) tags.push("Families", "Work from home");
    else tags.push("Everyday streaming", "Small households");
    if ((plan.uploadMbps ?? 0) >= 300) tags.push("Fast uploads");
  } else if (plan.category === "home5g") {
    if (plan.contractMonths === 0) tags.push("No lock-in", "Renters");
    else tags.push("No-fibre homes", "Plug & play");
    tags.push(plan.dataUnlimited ? "Heavy streaming" : "Home Wi-Fi");
  } else if (plan.category === "prepaid") {
    if ((plan.promoPrice ?? plan.price) <= 25) tags.push("Budget SIM");
    if (plan.dataUnlimited || (plan.dataGb ?? 0) >= 300) tags.push("Heavy data");
    if (plan.routerPolicy === "Router / MiFi Allowed") tags.push("Router OK");
    if (plan.roamingIncluded) tags.push("Travellers");
    if (plan.esimAvailable && tags.length < 3) tags.push("eSIM ready");
    if (tags.length < 2) tags.push("Everyday use");
  } else {
    if (plan.linesIncluded > 1) tags.push(`${plan.linesIncluded} family lines`);
    if (plan.dataUnlimited || (plan.dataGb ?? 0) >= 500) tags.push("Heavy data");
    if (plan.contractMonths === 0) tags.push("No lock-in");
    if (plan.roamingIncluded) tags.push("Travellers");
    if (tags.length < 2) tags.push("Everyday use");
  }
  return [...new Set(tags)].slice(0, 3);
}

function autoTagline(plan) {
  if (TAGLINE_OVERRIDES[plan.id]) return TAGLINE_OVERRIDES[plan.id];
  const price = rm(plan.promoPrice ?? plan.price);
  if (plan.billingCycle === "annual" && plan.annualPrice) {
    return `RM${plan.annualPrice}/year (${price}/mo eq.) — 365-day SIM validity with no contract.`;
  }
  if (plan.category === "fibre") {
    const down = speed(plan.downloadMbps);
    const up = plan.uploadMbps ? ` / ${speed(plan.uploadMbps)} up` : " download";
    return `${down}${up} fibre on a ${contractText(plan.contractMonths)}.`;
  }
  if (plan.category === "home5g") {
    return `${plan.dataShort} home internet — ${contractText(plan.contractMonths)}.`;
  }
  if (plan.category === "prepaid") {
    return `${plan.dataShort} prepaid at ${price}/mo${plan.roamingIncluded ? " with roaming" : ""}.`;
  }
  return `${plan.dataShort} postpaid at ${price}/mo (${contractText(plan.contractMonths)}).`;
}

function autoDescription(plan, provider, network) {
  const standard = plan.billingCycle === "annual" && plan.annualPrice
    ? `${provider.name} offers ${plan.name} at RM${plan.annualPrice}/year (${rm(plan.price)}/month equivalent).`
    : `${provider.name} lists ${plan.name} at ${rm(plan.price)}/month${plan.promoPrice ? `, currently discounted to ${rm(plan.promoPrice)}/month` : ""}.`;
  if (plan.category === "fibre") {
    const upload = plan.uploadMbps ? `${speed(plan.uploadMbps)} upload` : "unpublished upload speed";
    return `${standard} Delivers ${speed(plan.downloadMbps)} download and ${upload} over FTTH on a ${contractText(plan.contractMonths)}. Hardware: ${plan.hotspotSummary}.`;
  }
  return `${standard} Runs on ${network.name} (${plan.fiveGMode}). ${cleanText(plan.dataSummary).replace(/\.$/, "")}. Hotspot/Router: ${plan.hotspotShort}. Contract: ${contractText(plan.contractMonths)}.`;
}

function normalizePlan(raw, sourceKind) {
  const id = raw.id || slugify(`${raw.provider}-${raw.name}`);
  const providerId = resolveProviderId(raw);
  const provider = providerById.get(providerId);
  if (!provider) { skipped.push({ id, reason: `no provider profile for ${raw.provider ?? raw.providerId}` }); return null; }
  if (EXCLUDED_PLAN_PROVIDER_IDS.has(providerId)) { skipped.push({ id, reason: "provider profile only" }); return null; }
  const category = raw.category === "fibre" || sourceKind === "fibre" ? "fibre" : raw.category;
  if (!(category in CATEGORY_ORDER)) { skipped.push({ id, reason: `unknown category ${category}` }); return null; }
  if (typeof raw.price !== "number" || !Number.isFinite(raw.price) || raw.price <= 0) { skipped.push({ id, reason: "no verified positive price" }); return null; }

  const promoPrice = typeof raw.promoPrice === "number" && raw.promoPrice > 0 && raw.promoPrice < raw.price ? raw.promoPrice : null;
  const contractMonths = Object.prototype.hasOwnProperty.call(CONTRACT_OVERRIDES, id)
    ? CONTRACT_OVERRIDES[id]
    : (raw.contractMonths === null || raw.contractMonths === undefined ? null : Number(raw.contractMonths));
  const dataGb = DATA_GB_OVERRIDES[id] ?? (typeof raw.dataGb === "number" && raw.dataGb > 0 ? raw.dataGb : null);
  const dataSummary = cleanText(raw.dataSummary) || "Not stated";
  const derivedUnlimited = deriveUnlimited(dataGb, dataSummary);
  const dataUnlimited = Object.prototype.hasOwnProperty.call(DATA_UNLIMITED_OVERRIDES, id) ? DATA_UNLIMITED_OVERRIDES[id] : derivedUnlimited;
  const networkId = category === "fibre" ? "fibre" : (raw.networkId && networkById.has(raw.networkId) ? raw.networkId : MOBILE_NETWORK_BY_PROVIDER[providerId] ?? "dnb-5g");
  const network = networkById.get(networkId);
  const billingCycle = raw.billingCycle === "annual" ? "annual" : "monthly";

  const plan = {
    id,
    providerId,
    category,
    name: cleanText(raw.name),
    price: raw.price,
    promoPrice: promoPrice ?? undefined,
    promoMonths: PROMO_MONTHS_OVERRIDES[id] ?? (typeof raw.promoMonths === "number" ? raw.promoMonths : null),
    priceNote: promoPrice ? (PRICE_NOTE_OVERRIDES[id] ?? shorten(raw.promoNote) ?? "Promotional price listed by provider.") : undefined,
    billingCycle,
    annualPrice: typeof raw.annualPrice === "number" ? raw.annualPrice : null,
    sstIncluded: category === "prepaid" ? true : false,
    dataSummary,
    dataGb,
    dataUnlimited,
  };

  plan.hotspotSummary = cleanText(raw.hotspotSummary) || "Not stated";
  plan.callsSummary = cleanText(raw.callsSummary) || "Not stated";
  plan.roamingSummary = cleanText(raw.roamingSummary) || "Not stated";

  if (category === "fibre") {
    plan.downloadMbps = typeof raw.downloadMbps === "number" ? raw.downloadMbps : null;
    plan.uploadMbps = UPLOAD_MBPS_OVERRIDES[id] ?? (typeof raw.uploadMbps === "number" && raw.uploadMbps > 0 ? raw.uploadMbps : null);
    if (!plan.downloadMbps) { skipped.push({ id, reason: "fibre plan missing download speed" }); return null; }
  }

  const hotspot = deriveHotspot(plan, providerId);
  const calls = deriveCalls(plan);
  const roaming = deriveRoaming(plan);
  plan.hotspotSummary = hotspot.summary;
  plan.hotspotShort = hotspot.short;
  plan.hotspotIncluded = hotspot.included;
  plan.callsSummary = calls.summary;
  plan.callsShort = calls.short;
  plan.callsIncluded = calls.included;
  plan.roamingSummary = roaming.summary;
  plan.roamingIncluded = roaming.included;
  plan.dataShort = deriveDataShort(plan);
  plan.perks = cleanPerks(raw.perks, category);
  plan.contractMonths = contractMonths;
  plan.networkId = networkId;
  plan.is5g = category === "fibre" || networkId === "satellite"
    ? false
    : (typeof raw.is5g === "boolean" ? raw.is5g : KNOWN_5G_PROVIDERS.has(providerId));
  plan.fiveGMode = deriveFiveGMode(raw, plan, providerId);
  plan.routerPolicy = deriveRouterPolicy(raw, plan, providerId);
  plan.region = deriveRegion(raw, plan);
  plan.linesIncluded = deriveLinesIncluded(raw, plan);
  plan.esimAvailable = category === "fibre" || networkId === "satellite"
    ? false
    : (typeof raw.esimAvailable === "boolean" ? raw.esimAvailable : ESIM_PROVIDERS.has(providerId));
  plan.routerIncluded = raw.routerIncluded ?? (category === "fibre" || category === "home5g" ? plan.hotspotShort : undefined);
  plan.installationFee = raw.installationFee === 0 ? "Free standard installation" : (typeof raw.installationFee === "number" ? `RM${raw.installationFee} installation` : (raw.installationFee ?? (category === "fibre" ? (providerId === "unifi" ? "Confirm on order" : "Free standard installation") : undefined)));
  plan.fupSummary = deriveFupSummary(plan);
  const tnc = PROVIDER_TNC[providerId];
  plan.postFupSpeed = derivePostFupSpeed(plan, tnc);
  plan.tncUrl = tnc?.tncUrl ?? provider.officialUrl;
  plan.etfNote = deriveEtfNote(plan, tnc);
  plan.upfrontFees = deriveUpfrontFees(plan, tnc);
  plan.tncHighlights = deriveTncHighlights(plan, tnc, plan.postFupSpeed, plan.etfNote);
  plan.sourceUrl = raw.sourceUrl || raw.officialUrl || provider.officialUrl;
  plan.confidence = raw.confidence === "needs-review" ? "needs-review" : "verified-official";
  plan.notes = NOTE_OVERRIDES[id] ?? (plan.confidence === "needs-review" ? "Unconfirmed FAQ-only tier; verify availability with provider." : undefined);
  plan.bestFor = deriveBestFor(plan);
  plan.tagline = autoTagline(plan);
  plan.description = autoDescription(plan, provider, network);
  if (FEATURED_IDS.has(id)) plan.featured = true;
  return plan;
}

const rawBatches = [
  { data: uResearch, kind: "mobile" },
  { data: dnbResearch, kind: "mobile" },
  { data: mvnoResearch, kind: "mobile" },
  { data: fiberResearch, kind: "fibre" },
  { data: updatesResearch, kind: "updates" },
];

const seen = new Map();
for (const batch of rawBatches) {
  for (const raw of batch.data?.plans ?? []) {
    const plan = normalizePlan(raw, batch.kind);
    if (!plan) continue;
    if (seen.has(plan.id)) {
      skipped.push({ id: plan.id, reason: "duplicate id" });
      continue;
    }
    seen.set(plan.id, plan);
  }
}

const plans = [...seen.values()].sort((a, b) =>
  CATEGORY_ORDER[a.category] - CATEGORY_ORDER[b.category]
  || (a.promoPrice ?? a.price) - (b.promoPrice ?? b.price)
  || a.providerId.localeCompare(b.providerId)
  || a.name.localeCompare(b.name));

const networks = NETWORKS.map((network) => ({
  ...network,
  brands: PROVIDERS.filter((provider) => provider.status === "active" && provider.networkIds.includes(network.id)).map((provider) => provider.id),
}));

const enrichedProviders = PROVIDERS.map((p) => ({
  ...p,
  logoFile: PROVIDER_LOGO_FILES[p.id],
  ...(PROVIDER_TNC[p.id] ?? {}),
}));

const catalog = {
  meta: META,
  networks,
  providers: enrichedProviders,
  closedProviders: CLOSED_PROVIDERS,
  plans,
};

fs.writeFileSync("src/data/catalog.json", `${JSON.stringify(catalog, null, 2)}\n`);
const counts = Object.fromEntries(Object.keys(CATEGORY_ORDER).map((k) => [k, plans.filter((p) => p.category === k).length]));
const nullContracts = plans.filter((p) => p.contractMonths === null).length;
const nullUploads = plans.filter((p) => p.category === "fibre" && p.uploadMbps === null).length;
const annuals = plans.filter((p) => p.billingCycle === "annual").length;
console.log(`Built src/data/catalog.json: ${plans.length} plans (${JSON.stringify(counts)}, annual=${annuals}), ${PROVIDERS.length} providers, ${CLOSED_PROVIDERS.length} closed providers, ${networks.length} networks.`);
console.log(`Quality check: nullContracts=${nullContracts}, nullFibreUploads=${nullUploads}, skipped=${skipped.length}`);
