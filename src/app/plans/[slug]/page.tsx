import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import {
  ArrowRight, ArrowUpRight, CalendarDays, Check, CreditCard, Gauge, Globe2, Info, MapPin, Signal, Smartphone, Wifi,
} from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CompareButton } from "@/components/compare-button";
import { PlanCard } from "@/components/plan-card";
import { ProviderMark } from "@/components/provider-mark";
import {
  catalog, effectivePrice, getNetwork, getPlanById, getProvider, getRelatedPlans, hasPromo,
} from "@/lib/catalog";
import { formatContract, formatDate, formatRM, formatSpeed } from "@/lib/format";
import { siteUrl } from "@/lib/site";
import { CATEGORY_META, type Confidence } from "@/lib/types";

export const dynamicParams = false;

export function generateStaticParams() {
  return catalog.plans.map((plan) => ({ slug: plan.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const plan = getPlanById(slug);
  if (!plan) return { title: "Plan not found" };
  const provider = getProvider(plan.providerId);
  const category = CATEGORY_META[plan.category];
  const title = `${plan.name} — ${provider?.name ?? "Provider"} ${category.label} plan`;
  const description = `${plan.tagline} ${plan.dataSummary}; ${formatContract(plan.contractMonths)}; ${formatRM(effectivePrice(plan))}/month.`;
  const url = `${siteUrl}/plans/${plan.id}/`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title: `${title} | Sinyal`, description, url, type: "article" },
    twitter: { card: "summary", title: `${title} | Sinyal`, description },
  };
}

const CONFIDENCE: Record<Confidence, { label: string; short: string; className: string }> = {
  "verified-official": { label: "Verified against an official source", short: "Official source", className: "confidence-badge" },
  "supplied-lead": { label: "Compiled from supplied research lead", short: "Research lead", className: "confidence-badge is-lead" },
  "needs-review": { label: "Needs further review", short: "Needs review", className: "confidence-badge is-review" },
};

export default async function PlanDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const plan = getPlanById(slug);
  if (!plan) notFound();
  const provider = getProvider(plan.providerId);
  const network = getNetwork(plan.networkId);
  if (!provider) notFound();
  const category = CATEGORY_META[plan.category];
  const price = effectivePrice(plan);
  const promo = hasPromo(plan);
  const confidence = CONFIDENCE[plan.confidence];
  const related = getRelatedPlans(plan, 3);
  const reviewed = formatDate(catalog.meta.lastReviewed);

  const specs = plan.category === "fibre"
    ? [
        { label: "Download speed", value: formatSpeed(plan.downloadMbps), icon: Gauge },
        { label: "Upload speed", value: plan.uploadMbps ? formatSpeed(plan.uploadMbps) : "Not published", icon: Gauge },
        { label: "Data allowance", value: plan.dataSummary, icon: Wifi },
        { label: "Home Wi-Fi", value: plan.hotspotShort ?? plan.hotspotSummary, icon: Wifi },
        { label: "Contract", value: formatContract(plan.contractMonths), icon: CalendarDays },
        { label: "Network", value: network?.name ?? "Fibre", icon: Globe2 },
      ]
    : [
        { label: "Data", value: plan.dataSummary, icon: Wifi },
        { label: "Hotspot", value: plan.hotspotSummary, icon: Signal },
        { label: "Calls", value: plan.callsSummary, icon: Smartphone },
        { label: "Roaming", value: plan.roamingSummary, icon: Globe2 },
        { label: "Contract", value: formatContract(plan.contractMonths), icon: CalendarDays },
        { label: "Host network", value: network?.name ?? "Not stated", icon: Signal },
        { label: "5G access", value: plan.is5g ? "5G included in this plan" : "Not confirmed as a 5G plan", icon: Signal },
        { label: "Plan type", value: category.plural, icon: CreditCard },
      ];

  const finePrint: string[] = [];
  if (plan.priceNote) finePrint.push(plan.priceNote);
  if (plan.notes) finePrint.push(plan.notes);
  if (plan.confidence !== "verified-official") finePrint.push("This listing comes from a research lead rather than a fully verified official page. Confirm the current price and inclusions with the provider before buying.");
  if (plan.contractMonths && plan.contractMonths > 0) finePrint.push(`This plan carries a ${plan.contractMonths}-month contract. Check the early-termination charge and whether any promotional price changes during the term before signing up.`);
  else if (plan.contractMonths === 0) finePrint.push("No lock-in is listed for the plan itself. Device instalments, router purchases or optional add-ons may carry separate terms.");
  if (plan.category === "fibre") finePrint.push("Fibre availability, installation lead time and final in-home speed depend on your address and wiring. Wi-Fi performance also depends on your router and devices.");
  else if (plan.category === "home5g") finePrint.push("5G home broadband performance depends on signal at your exact address and on network congestion. Check that the router is compatible with the host network and that the plan permits router use.");
  else finePrint.push("Mobile plans are generally intended for phone and tablet use. Check the provider’s hotspot, router and MiFi rules before using the SIM as home internet.");
  finePrint.push("Coverage and actual speeds vary by address, device and time of day. Prices are in Malaysian ringgit per month and were reviewed on " + reviewed + ". Promotions can end or change without notice.");

  const buyList = plan.category === "fibre"
    ? [
        { label: "Download", value: formatSpeed(plan.downloadMbps) },
        { label: "Upload", value: plan.uploadMbps ? formatSpeed(plan.uploadMbps) : "Not published" },
        { label: "Contract", value: formatContract(plan.contractMonths) },
        { label: "Home Wi-Fi", value: plan.hotspotShort ?? plan.hotspotSummary },
      ]
    : [
        { label: "Data", value: plan.dataShort ?? plan.dataSummary },
        { label: "Hotspot", value: plan.hotspotShort ?? plan.hotspotSummary },
        { label: "Calls", value: plan.callsShort ?? plan.callsSummary },
        { label: "Contract", value: formatContract(plan.contractMonths) },
      ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: plan.name,
        description: plan.description,
        category: category.plural,
        brand: { "@type": "Brand", name: provider.name },
        url: `${siteUrl}/plans/${plan.id}/`,
        offers: {
          "@type": "Offer",
          price: price,
          priceCurrency: "MYR",
          url: plan.sourceUrl,
          availability: "https://schema.org/InStock",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Plans", item: `${siteUrl}/plans/` },
          { "@type": "ListItem", position: 3, name: plan.name, item: `${siteUrl}/plans/${plan.id}/` },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="detail-hero">
        <div className="container">
          <Breadcrumbs items={[
            { label: "Plans", href: "/plans/" },
            { label: category.plural, href: `/plans/?category=${plan.category}` },
            { label: plan.name },
          ]} />
          <div className="detail-top">
            <article className="detail-main-card" style={{ "--detail-glow": category.softColor } as CSSProperties}>
              <div className="detail-provider-row">
                <ProviderMark provider={provider} size="lg" />
                <Link href={`/providers/${provider.id}/`} className="provider-name">{provider.name}</Link>
                <span className="detail-pill network-pill">{network?.shortName ?? "Plan"}</span>
                <span className={`detail-pill category-${plan.category}`}>{category.label}</span>
              </div>
              <h1>{plan.name}</h1>
              <p className="detail-tagline">{plan.tagline}</p>
              <p className="detail-description">{plan.description}</p>
              {plan.bestFor.length > 0 && (
                <div className="best-for-row">
                  {plan.bestFor.map((item) => <span className="best-for-chip" key={item}><Check size={12} strokeWidth={2.6} aria-hidden="true" /> {item}</span>)}
                </div>
              )}
            </article>

            <aside className="detail-buy-box" aria-label="Plan price and actions">
              <p className="buy-kicker">Monthly price</p>
              <div className="buy-price">
                <span className="amount">{formatRM(price)}</span>
                <span className="per">/month</span>
                {promo && <span className="was">{formatRM(plan.price)}</span>}
              </div>
              <p className="buy-note">{plan.priceNote ?? (promo ? "Promotional price listed by the provider." : "Standard monthly price listed by the provider.")}</p>
              <dl className="buy-list">
                {buyList.map((item) => (
                  <div className="buy-list-item" key={item.label}><dt>{item.label}</dt><dd><strong>{item.value}</strong></dd></div>
                ))}
              </dl>
              <div className="buy-actions">
                <a href={provider.officialUrl} target="_blank" rel="noopener noreferrer" className="btn btn-lime btn-block">Visit {provider.name} <ArrowUpRight size={16} aria-hidden="true" /></a>
                <CompareButton planId={plan.id} planName={plan.name} tone="dark" />
              </div>
              <p className="buy-source">Prices reviewed {reviewed} · <a href={plan.sourceUrl} target="_blank" rel="noopener noreferrer">View source</a></p>
            </aside>
          </div>
        </div>
      </section>

      <section className="detail-body">
        <div className="container">
          <nav className="detail-tabs" aria-label="Plan sections">
            <a href="#overview" className="detail-tab is-active">Overview</a>
            <a href="#what-you-get" className="detail-tab">Plan Details</a>
            <a href="#why-stands-out" className="detail-tab">Highlights</a>
            <a href="#before-sign-up" className="detail-tab">Before You Sign Up</a>
          </nav>
          <div className="detail-content">
            <div className="detail-sections">
              <section className="detail-section" id="overview" aria-labelledby="what-you-get">
                <h2 id="what-you-get">What you get</h2>
                <p>The numbers and terms that shape this plan, normalised so you can compare it fairly.</p>
                <dl className="detail-spec-grid">
                  {specs.map((spec) => {
                    const Icon = spec.icon;
                    return (
                      <div className="detail-spec" key={spec.label}>
                        <dt className="detail-spec-label"><Icon size={13} aria-hidden="true" /> {spec.label}</dt>
                        <dd className="detail-spec-value">{spec.value}</dd>
                      </div>
                    );
                  })}
                </dl>
              </section>

              <section className="detail-section" id="why-stands-out" aria-labelledby="why-stands-out">
                <h2 id="why-stands-out">Why it stands out</h2>
                <p>The extras and inclusions that make this option worth a closer look.</p>
                <ul className="perk-list">
                  {plan.perks.length > 0 ? plan.perks.map((perk) => (
                    <li key={perk}><Check size={16} strokeWidth={2.5} aria-hidden="true" /><span>{perk}</span></li>
                  )) : <li><Info size={16} aria-hidden="true" /><span>See the provider page for the full list of inclusions.</span></li>}
                </ul>
              </section>

              <section className="detail-section" id="before-sign-up" aria-labelledby="before-sign-up">
                <h2 id="before-sign-up">Before you sign up</h2>
                <p>The fine print worth checking, especially if this is a promotional plan or a long contract.</p>
                <ul className="fine-print-list">
                  {finePrint.map((line) => <li key={line}><Info size={15} aria-hidden="true" /><span>{line}</span></li>)}
                </ul>
                <div className="source-box" id="source">
                  <div className="source-box-text">
                    <strong>Source &amp; confidence</strong>
                    Compiled from {provider.name}’s plan page, reviewed {reviewed}. {confidence.label}.
                  </div>
                  <span className={confidence.className}>{confidence.short}</span>
                </div>
                <p style={{ marginTop: 14, fontSize: "0.78rem" }}><a className="inline-link" href={plan.sourceUrl} target="_blank" rel="noopener noreferrer">Open the source for this plan <ArrowUpRight size={12} aria-hidden="true" style={{ display: "inline", verticalAlign: "-1px" }} /></a></p>
              </section>
            </div>

            <aside className="profile-aside">
              <div className="aside-card">
                <h3>Put it head-to-head</h3>
                <p style={{ marginBottom: 14 }}>Add this plan to your shortlist, then compare it with any other mobile, 5G home or fibre option.</p>
                <CompareButton planId={plan.id} planName={plan.name} tone="light" />
                <Link href="/compare/" className="text-link" style={{ marginTop: 13 }}>Open comparison <ArrowRight size={14} aria-hidden="true" /></Link>
              </div>
              <div className="aside-card">
                <h3>About {provider.name}</h3>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                  <ProviderMark provider={provider} size="md" />
                  <div><strong style={{ display: "block", fontSize: "0.88rem", letterSpacing: "-0.015em" }}>{provider.typeLabel}</strong><span style={{ fontSize: "0.72rem", color: "#6b7e8b" }}>{network?.name ?? "Fibre broadband"}</span></div>
                </div>
                <p>{provider.tagline}</p>
                <Link href={`/providers/${provider.id}/`} className="text-link" style={{ marginTop: 13 }}>Provider profile <ArrowUpRight size={14} aria-hidden="true" /></Link>
              </div>
              <div className="aside-card aside-tip">
                <h3><MapPin size={16} aria-hidden="true" style={{ display: "inline", verticalAlign: "-2px", marginRight: 5 }} />Check your address</h3>
                <p>National network maps are a guide, not a promise. Confirm coverage or fibre serviceability at your exact home and workplace before you commit.</p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="related-section" aria-labelledby="related-title">
          <div className="container">
            <div className="section-head">
              <div className="head-copy"><span className="eyebrow">Similar plans</span><h2 id="related-title">Worth comparing too.</h2></div>
              <Link href={`/plans/?category=${plan.category}`} className="text-link">More {category.plural.toLowerCase()} <ArrowRight size={15} aria-hidden="true" /></Link>
            </div>
            <div className="plan-grid">{related.map((item) => <PlanCard key={item.id} plan={item} />)}</div>
          </div>
        </section>
      )}
    </>
  );
}
