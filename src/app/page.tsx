import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CreditCard, Globe2, Home, Scale, Smartphone, Sparkles, Wifi } from "lucide-react";
import { HomeSearch } from "@/components/home-search";
import { HomePlanShowcase } from "@/components/home-plan-showcase";
import { GuideCard } from "@/components/guide-card";
import { LogoMark } from "@/components/logo";
import { ProviderMark } from "@/components/provider-mark";
import { editorPicks } from "@/data/picks";
import { allGuides } from "@/lib/guides";
import {
  catalog, effectivePrice, getCatalogStats, getCategoryCounts, getMinPriceByCategory, getPlanById, getPlansByProvider, getProvider, getProvidersByNetwork,
} from "@/lib/catalog";
import { PICK_GRADIENTS } from "@/lib/brand";
import { formatContract, formatRM, formatSpeed } from "@/lib/format";
import { siteDescription, siteUrl } from "@/lib/site";
import { CATEGORY_META, type Category } from "@/lib/types";

export const metadata: Metadata = {
  alternates: { canonical: `${siteUrl}/` },
  title: "Sinyal — Compare Malaysian mobile, 5G home & fibre plans",
  description: siteDescription,
};

const BROWSE_ICONS = { prepaid: Smartphone, postpaid: CreditCard, home5g: Wifi, fibre: Home } as const;

export default function HomePage() {
  const stats = getCatalogStats();
  const counts = getCategoryCounts();
  const picks = editorPicks.map((pick) => ({ pick, plan: getPlanById(pick.planId) })).filter((item) => Boolean(item.plan));
  const dealIds = Array.from(new Set([...editorPicks.map((pick) => pick.planId), "celcomdigi-postpaid-5g-100", "unifi-home-fibre-500mbps"]));
  const dealPlans = dealIds.map((id) => getPlanById(id)).filter((plan): plan is NonNullable<typeof plan> => Boolean(plan)).slice(0, 5);
  const allProviders = catalog.providers
    .map((provider) => ({ provider, plans: getPlansByProvider(provider.id) }))
    .filter((item) => item.plans.length > 0)
    .sort((a, b) => b.plans.length - a.plans.length || a.provider.name.localeCompare(b.provider.name));
  const homeGuides = allGuides.slice(0, 3);
  const browseCategories: { category: Category; blurb: string }[] = [
    { category: "prepaid", blurb: "Low-cost SIMs, big-data passes and no-contract options." },
    { category: "postpaid", blurb: "Unlimited data, hotspot buckets and roaming perks." },
    { category: "home5g", blurb: "Quick-to-deploy home internet on 5G, with or without a router." },
    { category: "fibre", blurb: "100Mbps to 2Gbps home fibre with routers and installation." },
  ];

  return (
    <>
      <section className="hero bpp-hero" aria-labelledby="hero-title">
        <div className="container hero-center">
          <span className="hero-kicker"><span className="pill-dot"><Sparkles size={13} aria-hidden="true" /></span> Independent Malaysian plan comparison</span>
          <h1 id="hero-title">Compare Mobile, 5G Home &amp; Fibre Plans</h1>
          <p className="hero-lede">We’ve analysed {stats.plans} plans from {stats.providers} providers — side by side, with the network behind every brand and each price linked to its source.</p>
          <HomeSearch />
          <div className="hero-stats-row" aria-label="Catalog coverage">
            <span><strong>{stats.plans}</strong> plans compared</span>
            <span><strong>{stats.providers}</strong> providers tracked</span>
            <span><strong>{stats.sources}</strong> source links</span>
            <span><strong>RM0</strong> cost to use</span>
          </div>
        </div>
        <div className="container deal-strip-wrap">
          <div className="deal-strip" aria-label="Featured plans">
            {dealPlans.map((plan) => {
              const provider = getProvider(plan.providerId);
              const category = CATEGORY_META[plan.category];
              if (!provider) return null;
              return (
                <article className="deal-card" key={plan.id}>
                  <div className="deal-card-top">
                    <ProviderMark provider={provider} size="sm" />
                    <div><span className="deal-provider">{provider.name}</span><span className="deal-category">{category.label}</span></div>
                  </div>
                  <h2><Link href={`/plans/${plan.id}/`}>{plan.name}</Link></h2>
                  <p>{plan.tagline}</p>
                  <div className="deal-card-foot">
                    <strong>{formatRM(effectivePrice(plan))}<span>/mo</span></strong>
                    <Link href={`/plans/${plan.id}/`} className="deal-link">See Deal <ArrowRight size={13} aria-hidden="true" /></Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section showcase-section" aria-labelledby="compare-title">
        <div className="container">
          <div className="center-head">
            <span className="eyebrow">Compare plans</span>
            <h2 id="compare-title">Compare Plans by Category</h2>
            <p>Every card shows the effective monthly price, data, hotspot, contract and network. Add up to three plans to compare them side by side.</p>
          </div>
          <HomePlanShowcase />
        </div>
      </section>

      <section className="section browse-section" aria-labelledby="browse-title">
        <div className="container">
          <div className="center-head">
            <span className="eyebrow">Find your lane</span>
            <h2 id="browse-title">Browse the Best Plans</h2>
            <p>Start with the category that fits how you connect. Every route leads to the same source-linked plan catalog.</p>
          </div>
          <div className="browse-grid">
            {browseCategories.map(({ category, blurb }) => {
              const meta = CATEGORY_META[category];
              const Icon = BROWSE_ICONS[category];
              const min = getMinPriceByCategory(category);
              return (
                <Link key={category} href={`/plans/?category=${category}&sort=recommended`} className="browse-tile">
                  <span className="browse-icon"><Icon size={23} strokeWidth={1.9} aria-hidden="true" /></span>
                  <span className="browse-copy">
                    <strong>{meta.plural}</strong>
                    <span>{blurb}</span>
                    <span className="browse-meta">{min !== null ? `From ${formatRM(min)}/mo · ` : ""}{counts[category]} plans</span>
                  </span>
                  <span className="browse-arrow"><ArrowRight size={17} aria-hidden="true" /></span>
                </Link>
              );
            })}
            <Link href="/plans/" className="browse-tile">
              <span className="browse-icon"><Scale size={23} strokeWidth={1.9} aria-hidden="true" /></span>
              <span className="browse-copy"><strong>Compare Plans Side by Side</strong><span>Shortlist up to three plans and see exactly where they differ.</span><span className="browse-meta">All {stats.plans} plans</span></span>
              <span className="browse-arrow"><ArrowRight size={17} aria-hidden="true" /></span>
            </Link>
            <Link href="/providers/" className="browse-tile">
              <span className="browse-icon"><Globe2 size={23} strokeWidth={1.9} aria-hidden="true" /></span>
              <span className="browse-copy"><strong>Network &amp; Provider Map</strong><span>See which brands run on U Mobile ULTRA5G, DNB 5G or fibre.</span><span className="browse-meta">{stats.providers} provider profiles</span></span>
              <span className="browse-arrow"><ArrowRight size={17} aria-hidden="true" /></span>
            </Link>
          </div>
        </div>
      </section>

      {picks.length > 0 && (
        <section className="section picks-section" aria-labelledby="picks-title">
          <div className="container">
            <div className="home-section-head">
              <div><span className="eyebrow">Editors’ picks · December 2026</span><h2 id="picks-title">Our Picks for the Best Plans</h2><p>Four thoughtful starting points for common needs, chosen by reading the fine print — not by who paid the most.</p></div>
              <Link href="/plans/" className="text-link">See all plans <ArrowRight size={15} aria-hidden="true" /></Link>
            </div>
            <div className="picks-grid">
              {picks.map(({ pick, plan }, index) => {
                if (!plan) return null;
                const provider = getProvider(plan.providerId);
                const meta = CATEGORY_META[plan.category];
                return (
                  <article className="pick-card feature-pick" key={pick.planId}>
                    <div className="pick-art" style={{ background: PICK_GRADIENTS[index % PICK_GRADIENTS.length] }}>
                      <span className="pick-art-kicker">{pick.label}</span>
                      <div className="pick-art-brand">{provider && <ProviderMark provider={provider} size="sm" className="mark-on-accent" />} {provider?.name}</div>
                      <h3>{plan.name}</h3>
                      <div className="pick-art-price">{formatRM(effectivePrice(plan))}<span>/mo</span></div>
                    </div>
                    <div className="pick-body">
                      <div className="pick-top"><span className="pick-number">{String(index + 1).padStart(2, "0")}</span><span className="pick-label">{meta.label}</span></div>
                      <p className="pick-reason">{pick.reason}</p>
                      <div className="pick-specs">
                        <span className="pick-spec">{plan.category === "fibre" ? formatSpeed(plan.downloadMbps) : (plan.dataShort ?? plan.dataSummary)}</span>
                        <span className="pick-spec">{formatContract(plan.contractMonths)}</span>
                      </div>
                      <Link href={`/plans/${plan.id}/`} className="pick-link"><span>{pick.kicker}</span><ArrowUpRight size={16} aria-hidden="true" /></Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <section className="section network-section" aria-labelledby="network-title">
        <div className="container">
          <div className="home-section-head">
            <div><span className="eyebrow">The network map</span><h2 id="network-title">A Logo Is Not a Network</h2><p>Most Malaysian mobile brands ride on one of two 5G network families. We label the host network on every plan — and cover fibre separately, because it runs on a different set of wires.</p></div>
            <Link href="/providers/" className="btn btn-outline">Explore Providers &amp; Networks <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
          <div className="network-columns">
            {catalog.networks.map((network) => {
              const brands = getProvidersByNetwork(network.id);
              return (
                <article className="network-card" key={network.id} style={{ "--net-color": network.color } as CSSProperties}>
                  <div className="network-card-head">
                    <div className="network-card-title"><span className="network-swatch" aria-hidden="true" />{network.name}</div>
                    <span className="network-tech">{network.technology}</span>
                  </div>
                  <p className="network-summary">{network.summary}</p>
                  <div className="network-brands">
                    {brands.map((brand) => (
                      <Link key={brand.id} href={`/providers/${brand.id}/`} className="network-brand"><ProviderMark provider={brand} size="xs" />{brand.name}</Link>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
          <p className="network-footnote">Network arrangements reviewed December 2026. Coverage varies by address — always check the provider’s live coverage map.</p>
        </div>
      </section>

      <section className="section-tight providers-section" aria-labelledby="providers-title">
        <div className="container">
          <div className="home-section-head compact-head">
            <div><span className="eyebrow">Who’s who</span><h2 id="providers-title">Know Who You’re Really Connecting To</h2></div>
            <Link href="/providers/" className="text-link">View all providers <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
          <div className="provider-strip" aria-label="Providers in the Sinyal directory">
            {allProviders.map(({ provider, plans }) => (
              <Link key={provider.id} href={`/providers/${provider.id}/`} className="provider-tile">
                <div className="provider-tile-top"><ProviderMark provider={provider} size="md" /><span className="provider-tile-arrow"><ArrowUpRight size={14} aria-hidden="true" /></span></div>
                <div><h3>{provider.name}</h3><p>{provider.typeLabel}</p></div>
                <div className="provider-tile-meta"><span>{plans.length} {plans.length === 1 ? "plan" : "plans"}</span><span>from {formatRM(Math.min(...plans.map(effectivePrice)))}</span></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section guides-section" aria-labelledby="guides-title">
        <div className="container">
          <div className="home-section-head">
            <div><span className="eyebrow">Read before you sign</span><h2 id="guides-title">Guides &amp; Resources</h2><p>No jargon and no sales pitch. Clear explanations of the things that decide whether a plan feels cheap six months later.</p></div>
            <Link href="/guides/" className="text-link">All guides <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
          <div className="guide-grid">
            {homeGuides.map((guide) => <GuideCard key={guide.slug} guide={guide} />)}
          </div>
        </div>
      </section>

      <section className="section author-section" aria-labelledby="author-title">
        <div className="container">
          <div className="author-panel">
            <div className="author-copy">
              <span className="author-avatar"><LogoMark size={54} /></span>
              <div>
                <span className="eyebrow">Independent by design</span>
                <h2 id="author-title">Hi, we’re Sinyal.</h2>
                <p>We built Sinyal to make Malaysian mobile, 5G home and fibre plans easier to compare. Every plan is normalised into the same fields, every listing links to its source, and no provider pays for placement or an editors’ pick.</p>
                <div className="author-actions">
                  <Link href="/methodology/" className="btn btn-blue">How We Research <ArrowRight size={15} aria-hidden="true" /></Link>
                  <Link href="/about/" className="btn btn-outline">About Sinyal</Link>
                </div>
              </div>
            </div>
            <div className="author-stats" aria-label="Sinyal at a glance">
              <div className="author-stat"><strong>{stats.plans}</strong><span>plans compared</span></div>
              <div className="author-stat"><strong>{stats.providers}</strong><span>providers tracked</span></div>
              <div className="author-stat"><strong>{stats.sources}</strong><span>source links cited</span></div>
              <div className="author-stat"><strong>{stats.categories}</strong><span>connection categories</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <div className="cta-band">
            <div className="cta-copy">
              <span className="eyebrow no-rule">Ready when you are</span>
              <h2>Stop guessing. Start comparing.</h2>
              <p>Filter by budget, data, contract and must-haves. Shortlist up to three plans and see exactly where they differ.</p>
            </div>
            <div className="cta-actions">
              <Link href="/plans/" className="btn btn-white btn-lg">Compare Plans <ArrowRight size={17} aria-hidden="true" /></Link>
              <Link href="/plans/?category=fibre" className="btn btn-outline-light btn-lg">Explore Fibre</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
