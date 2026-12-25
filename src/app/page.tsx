import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Home, Smartphone, Sparkles, Wifi, CreditCard, Info } from "lucide-react";
import { HomeSearch } from "@/components/home-search";
import { GuideCard } from "@/components/guide-card";
import { LogoMark } from "@/components/logo";
import { ProviderMark } from "@/components/provider-mark";
import { editorPicks } from "@/data/picks";
import { allGuides } from "@/lib/guides";
import {
  catalog, effectivePrice, getCatalogStats, getCategoryCounts, getMinPriceByCategory, getPlanById, getPlansByProvider, getProvider, getProvidersByNetwork,
} from "@/lib/catalog";
import { formatRM, formatSpeed } from "@/lib/format";
import { siteDescription, siteUrl } from "@/lib/site";
import { CATEGORY_META, type Category } from "@/lib/types";

export const metadata: Metadata = {
  alternates: { canonical: `${siteUrl}/` },
  title: "Sinyal — Compare Malaysian mobile, 5G home & fibre plans",
  description: siteDescription,
};

const CATEGORY_ICONS: Record<Category, typeof Smartphone> = {
  prepaid: Smartphone,
  postpaid: CreditCard,
  home5g: Wifi,
  fibre: Home,
};

export default function HomePage() {
  const stats = getCatalogStats();
  const counts = getCategoryCounts();
  const picks = editorPicks.map((pick) => ({ pick, plan: getPlanById(pick.planId) })).filter((item) => Boolean(item.plan));
  const heroPlan = getPlanById("umobile-ultra-prepaid-28") ?? catalog.plans.find((plan) => plan.category === "prepaid" && plan.featured) ?? catalog.plans.find((plan) => plan.category === "prepaid") ?? catalog.plans[0];
  const heroBroadband = getPlanById("yes-5g-flexi-broadband") ?? catalog.plans.find((plan) => plan.category === "home5g" && plan.contractMonths === 0) ?? catalog.plans.find((plan) => plan.category === "home5g") ?? catalog.plans[0];
  const heroProvider = getProvider(heroPlan.providerId);
  const broadbandProvider = getProvider(heroBroadband.providerId);
  const mobileNetworks = catalog.networks.filter((network) => network.id !== "fibre");
  const allProviders = catalog.providers
    .map((provider) => ({ provider, plans: getPlansByProvider(provider.id) }))
    .filter((item) => item.plans.length > 0)
    .sort((a, b) => b.plans.length - a.plans.length || a.provider.name.localeCompare(b.provider.name));
  const homeGuides = allGuides.slice(0, 3);
  const phoneSpecs = [
    { label: "Data", value: heroPlan.dataShort ?? heroPlan.dataSummary },
    { label: "Hotspot", value: (heroPlan.hotspotShort ?? heroPlan.hotspotSummary).replace(/ hotspot$/, "") },
    { label: "Contract", value: heroPlan.contractMonths === 0 ? "No lock" : heroPlan.contractMonths ? `${heroPlan.contractMonths} mo` : "Check" },
  ];

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="hero-eyebrow"><span className="pill-dot"><Sparkles size={13} aria-hidden="true" /></span> Independent Malaysian plan comparison</p>
            <h1 id="hero-title">Find the plan that actually <em>fits.</em></h1>
            <p className="hero-lede">Mobile, 5G home internet and fibre — compared side by side, with the network behind every brand and the fine print in plain sight.</p>
            <HomeSearch />
            <div className="hero-proof" aria-label="Catalog coverage">
              <div className="hero-proof-item"><span className="hero-proof-value">{stats.plans}</span><span className="hero-proof-label">plans compared</span></div>
              <div className="hero-proof-divider" aria-hidden="true" />
              <div className="hero-proof-item"><span className="hero-proof-value">{stats.providers}</span><span className="hero-proof-label">providers tracked</span></div>
              <div className="hero-proof-divider" aria-hidden="true" />
              <div className="hero-proof-item"><span className="hero-proof-value">{stats.sources}</span><span className="hero-proof-label">source links cited</span></div>
              <div className="hero-proof-divider" aria-hidden="true" />
              <div className="hero-proof-item"><span className="hero-proof-value">RM0</span><span className="hero-proof-label">cost to use Sinyal</span></div>
            </div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="hero-orbit"><span className="hero-orbit-dot" /></div>
            <div className="phone-mock">
              <div className="phone-screen">
                <div className="phone-notch"><span /><span /></div>
                <div className="phone-topbar">
                  <span className="phone-logo"><LogoMark size={23} /> sinyal</span>
                  <span className="phone-signal">Smart pick</span>
                </div>
                <p className="phone-kicker">Your shortlist</p>
                <p className="phone-heading">Good coverage.<br />Better value.</p>
                <div className="phone-plan">
                  <div className="phone-plan-top">
                    <span className="phone-plan-provider">{heroProvider && <ProviderMark provider={heroProvider} size="xs" />} {heroProvider?.name}</span>
                    <span className="phone-plan-tag">{CATEGORY_META[heroPlan.category].label}</span>
                  </div>
                  <p className="phone-plan-name">{heroPlan.name}</p>
                  <div className="phone-plan-price"><strong>{formatRM(effectivePrice(heroPlan))}</strong><span>/month</span></div>
                  <div className="phone-specs">
                    {phoneSpecs.map((spec) => <div className="phone-spec" key={spec.label}><b>{spec.value}</b><span>{spec.label}</span></div>)}
                  </div>
                  <div className="phone-plan-btn">View plan <ArrowUpRight size={11} /></div>
                </div>
                <div className="phone-mini-row">
                  <div><strong>{heroBroadband.name}</strong><span>{broadbandProvider?.name} · {formatRM(effectivePrice(heroBroadband))}/month</span></div>
                  <span className="phone-mini-badge">5G HOME</span>
                </div>
              </div>
            </div>
            <div className="float-card float-price">
              <span className="float-card-icon"><Wifi size={18} /></span>
              <div><strong>5G home from {formatRM(effectivePrice(heroBroadband))}/mo</strong><span>{heroBroadband.name}</span></div>
            </div>
            <div className="float-card float-nocontract">
              <span className="float-card-icon"><Check size={18} strokeWidth={2.6} /></span>
              <div><strong>No lock-in options</strong><span>Bring your own router</span></div>
            </div>
            <div className="float-trust"><Check size={12} strokeWidth={2.8} /> Every plan source-linked</div>
          </div>
        </div>
      </section>

      <section className="section category-section" aria-labelledby="categories-title">
        <div className="container">
          <div className="section-head">
            <div className="head-copy">
              <span className="eyebrow">Find your lane</span>
              <h2 id="categories-title">Start with how you connect.</h2>
              <p className="lede">A RM25 prepaid SIM, a 5G home router and a 1Gbps fibre line solve very different problems. Pick the lane that sounds like you.</p>
            </div>
            <Link href="/plans/" className="btn btn-outline">Compare everything <ArrowRight size={16} aria-hidden="true" /> </Link>
          </div>
          <div className="category-grid">
            {(Object.keys(CATEGORY_META) as Category[]).map((category) => {
              const meta = CATEGORY_META[category];
              const Icon = CATEGORY_ICONS[category];
              const minPrice = getMinPriceByCategory(category);
              return (
                <Link key={category} href={`/plans/?category=${category}`} className="category-card" style={{ "--cat-soft": meta.softColor, "--cat-color": meta.color } as CSSProperties}>
                  <div className="category-top">
                    <span className="category-icon"><Icon size={22} strokeWidth={1.9} aria-hidden="true" /></span>
                    <span className="category-arrow"><ArrowUpRight size={16} aria-hidden="true" /></span>
                  </div>
                  <h3>{meta.plural}</h3>
                  <p>{meta.description}</p>
                  <div className="category-meta">
                    <span>{minPrice !== null ? <>From <strong>{formatRM(minPrice)}</strong>/mo</> : "Compare options"}</span>
                    <span>{counts[category]} {counts[category] === 1 ? "plan" : "plans"}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {picks.length > 0 && (
        <section className="section-tight picks-section" aria-labelledby="picks-title">
          <div className="container">
            <div className="section-head">
              <div className="head-copy">
                <span className="eyebrow">Editors’ picks · December 2026</span>
                <h2 id="picks-title">Smart places to start.</h2>
                <p className="lede">Not a ranking of everything. Four thoughtful starting points for common needs, chosen by reading the fine print — not by who paid the most.</p>
              </div>
              <Link href="/plans/" className="text-link">See all plans <ArrowRight size={15} aria-hidden="true" /></Link>
            </div>
            <div className="picks-grid">
              {picks.map(({ pick, plan }, index) => {
                if (!plan) return null;
                const provider = getProvider(plan.providerId);
                const meta = CATEGORY_META[plan.category];
                return (
                  <article className="pick-card" key={pick.planId}>
                    <div className="pick-top"><span className="pick-number">{String(index + 1).padStart(2, "0")}</span><span className="pick-label">{pick.label}</span></div>
                    <div className="pick-provider">{provider && <ProviderMark provider={provider} size="xs" />} {provider?.name}</div>
                    <h3 className="pick-name">{plan.name}</h3>
                    <div className="pick-price"><strong>{formatRM(effectivePrice(plan))}</strong><span>/month · {meta.label}</span></div>
                    <div className="pick-specs">
                      <span className="pick-spec">{plan.category === "fibre" ? formatSpeed(plan.downloadMbps) : (plan.dataShort ?? plan.dataSummary)}</span>
                      <span className="pick-spec">{plan.contractMonths === 0 ? "No lock-in" : plan.contractMonths ? `${plan.contractMonths}-month term` : "Check terms"}</span>
                    </div>
                    <p className="pick-reason">{pick.reason}</p>
                    <Link href={`/plans/${plan.id}/`} className="pick-link"><span>{pick.kicker}</span><ArrowUpRight size={16} aria-hidden="true" /></Link>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <section className="network-section" aria-labelledby="network-title">
        <div className="container">
          <div className="network-panel">
            <div className="network-copy">
              <span className="eyebrow on-dark">The network map</span>
              <h2 id="network-title">A logo is not a network.</h2>
              <p>Your mobile brand is only half the story. Most Malaysian mobile brands ride on one of two 5G network families. We label the host network on every plan — and cover fibre separately, because it runs on a completely different set of wires.</p>
              <Link href="/providers/" className="btn btn-lime">Explore providers &amp; networks <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
            <div className="network-stack">
              {mobileNetworks.map((network) => {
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
                        <Link key={brand.id} href={`/providers/${brand.id}/`} className="network-brand">
                          <ProviderMark provider={brand} size="xs" />{brand.name}
                        </Link>
                      ))}
                    </div>
                  </article>
                );
              })}
              <p className="network-footnote"><Info size={13} aria-hidden="true" /> Network arrangements reviewed December 2026. Coverage varies by address — always check the provider’s live map.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section providers-section" aria-labelledby="providers-title">
        <div className="container">
          <div className="section-head">
            <div className="head-copy">
              <span className="eyebrow">Who’s who</span>
              <h2 id="providers-title">Know who you’re really connecting to.</h2>
              <p className="lede">From the host networks to the digital brands and MVNOs riding on them. Every profile explains the relationship in plain English.</p>
            </div>
            <Link href="/providers/" className="btn btn-outline">View all providers <ArrowRight size={16} aria-hidden="true" /></Link>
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
          <div className="section-head">
            <div className="head-copy">
              <span className="eyebrow">Read before you sign</span>
              <h2 id="guides-title">A little knowledge saves a lot of ringgit.</h2>
              <p className="lede">No jargon and no sales pitch. Just clear explanations of the things that decide whether a plan feels cheap six months later.</p>
            </div>
            <Link href="/guides/" className="text-link">All guides <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
          <div className="guide-grid">
            {homeGuides.map((guide) => <GuideCard key={guide.slug} guide={guide} />)}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <div className="cta-band">
            <div className="cta-copy">
              <span className="eyebrow no-rule">Ready when you are</span>
              <h2>Stop guessing. <span className="serif-accent">Start comparing.</span></h2>
              <p>Filter by budget, data, contract and must-haves. Shortlist up to three plans and see exactly where they differ.</p>
            </div>
            <div className="cta-actions">
              <Link href="/plans/" className="btn btn-primary btn-lg">Compare plans <ArrowRight size={17} aria-hidden="true" /></Link>
              <Link href="/plans/?category=fibre" className="btn btn-outline btn-lg">Explore fibre</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
