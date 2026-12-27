import Link from "next/link";
import { ArrowRight, Award, Calendar, ChevronRight, Infinity as InfinityIcon, Radio, Router, ShieldCheck, Smartphone, Wifi } from "lucide-react";
import { HomePlanShowcase, type ShowcaseTab } from "@/components/home-plan-showcase";
import { GuideCard } from "@/components/guide-card";
import { ProviderLogo } from "@/components/provider-mark";
import { editorPicks } from "@/data/picks";
import { allGuides } from "@/lib/guides";
import {
  catalog,
  effectivePrice,
  getAnnualPlans,
  getCatalogStats,
  getCategoryCounts,
  getMinPriceByCategory,
  getPlanById,
  getPlansByCategory,
  getProvider,
  getProvidersByNetwork,
} from "@/lib/catalog";
import { formatRM } from "@/lib/format";
import type { Plan } from "@/lib/types";

const HERO_DEAL_IDS = [
  "spark-standard-25",
  "umobile-ultra-prepaid-28",
  "yes-5g-flexi-broadband",
  "allo-fibre-100mbps",
  "time-fibre-home-600mbps",
];

function pickTop(plans: Plan[], limit = 8): Plan[] {
  return [...plans]
    .sort((a, b) => (a.featured ? 0 : 1) - (b.featured ? 0 : 1) || effectivePrice(a) - effectivePrice(b))
    .slice(0, limit);
}

export default function HomePage() {
  const stats = getCatalogStats();
  const counts = getCategoryCounts();
  const dealPlans = HERO_DEAL_IDS.map((id) => getPlanById(id)).filter((p): p is Plan => Boolean(p));

  const featuredMix = catalog.plans.filter((p) => p.featured).slice(0, 8);
  const tabs: ShowcaseTab[] = [
    { id: "top", label: "Top Picks", href: "/plans/", plans: featuredMix },
    { id: "prepaid", label: "Prepaid", href: "/plans/?category=prepaid", plans: pickTop(getPlansByCategory("prepaid").filter((p) => p.billingCycle !== "annual")) },
    { id: "postpaid", label: "Postpaid", href: "/plans/?category=postpaid", plans: pickTop(getPlansByCategory("postpaid")) },
    { id: "home5g", label: "5G & Satellite", href: "/plans/?category=home5g", plans: pickTop(getPlansByCategory("home5g")) },
    { id: "fibre", label: "Fibre", href: "/plans/?category=fibre", plans: pickTop(getPlansByCategory("fibre")) },
    { id: "annual", label: "365-Day / Annual", href: "/plans/?duration=annual", plans: getAnnualPlans().slice(0, 8) },
  ];

  const browseTiles = [
    { icon: Smartphone, title: "Prepaid SIMs", desc: `From ${formatRM(getMinPriceByCategory("prepaid"))}/mo · ${counts.prepaid} plans incl. eSIM`, href: "/plans/?category=prepaid" },
    { icon: InfinityIcon, title: "Unlimited & Postpaid", desc: `From ${formatRM(getMinPriceByCategory("postpaid"))}/mo · ${counts.postpaid} plans`, href: "/plans/?category=postpaid" },
    { icon: Router, title: "5G Home & Starlink", desc: `From ${formatRM(getMinPriceByCategory("home5g"))}/mo · ${counts.home5g} wireless plans`, href: "/plans/?category=home5g" },
    { icon: Wifi, title: "Fibre Broadband", desc: `From ${formatRM(getMinPriceByCategory("fibre"))}/mo · ${counts.fibre} FTTH plans`, href: "/plans/?category=fibre" },
    { icon: Calendar, title: "365-Day Backup SIMs", desc: "From RM30/year for OTP & secondary lines", href: "/plans/?duration=annual" },
    { icon: Radio, title: "Networks & Closed Telcos", desc: `${stats.activeProviders} active brands + ${stats.closedProviders} closed status tracker`, href: "/providers/" },
  ];

  const coreGuides = allGuides.slice(0, 3);
  const portOutGuide = allGuides.find((g) => g.slug === "how-to-port-out-switch-telco-malaysia");

  return (
    <>
      <section className="hero-section">
        <div className="container">
          <h1 className="hero-title">Compare Mobile, 5G Home &amp; Fibre Plans</h1>
          <p className="hero-subtitle">
            We’ve verified {stats.plans} plans across {stats.activeProviders} active Malaysian providers — side by side, with 5G SA, router rules, upload speeds and source links.
          </p>
          <p className="hero-note">
            Not sure where to start? See our <Link href="/plans/?picks=1">best Malaysian plans for late 2026</Link> or check <Link href="/providers/">which telcos closed down</Link>.
          </p>

          <div className="hero-quick-pills">
            <Link href="/plans/?picks=1" className="quick-pill">
              <Award size={15} aria-hidden="true" /> Best Plans 2026
            </Link>
            <Link href="/plans/?features=unlimited" className="quick-pill">
              <InfinityIcon size={15} aria-hidden="true" /> Best Unlimited 5G
            </Link>
            <Link href="/plans/?category=fibre" className="quick-pill">
              <Wifi size={15} aria-hidden="true" /> Fibre Deals
            </Link>
            <Link href="/plans/?duration=annual" className="quick-pill is-primary">
              <Calendar size={15} aria-hidden="true" /> 365-Day SIMs
            </Link>
          </div>

          <div className="deal-strip">
            {dealPlans.map((plan) => {
              const provider = getProvider(plan.providerId);
              return (
                <Link key={plan.id} href={`/plans/${plan.id}/`} className="deal-card">
                  <div className="deal-card-logo">
                    {provider && <ProviderLogo provider={provider} size="sm" />}
                  </div>
                  <h2 className="deal-card-title">{plan.name} — {formatRM(effectivePrice(plan))}/mo</h2>
                  <p className="deal-card-desc">{plan.tagline}</p>
                  <span className="deal-card-link">
                    See Deal <ChevronRight size={14} aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <HomePlanShowcase tabs={tabs} />

      <section className="section-block">
        <div className="container">
          <div className="section-header-row">
            <div>
              <h2 className="section-title">Browse The Best Plans</h2>
              <p className="section-sub">Jump straight to the plan category that fits your phone, router or home fibre setup.</p>
            </div>
          </div>
          <div className="browse-grid">
            {browseTiles.map((tile) => {
              const Icon = tile.icon;
              return (
                <Link key={tile.title} href={tile.href} className="browse-tile">
                  <span className="browse-tile-icon"><Icon size={18} aria-hidden="true" /></span>
                  <h3>{tile.title}</h3>
                  <p>{tile.desc}</p>
                  <span className="browse-tile-link">Explore <ChevronRight size={14} aria-hidden="true" /></span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <div className="section-header-row">
            <div>
              <h2 className="section-title">Top Picks for Late 2026</h2>
              <p className="section-sub">Four standout starting points chosen by reading the fine print — never paid placements.</p>
            </div>
            <Link href="/plans/?picks=1" className="section-link">See all picks <ArrowRight size={14} aria-hidden="true" /></Link>
          </div>
          <div className="picks-grid">
            {editorPicks.map((pick, idx) => {
              const plan = getPlanById(pick.planId);
              if (!plan) return null;
              const provider = getProvider(plan.providerId);
              return (
                <Link key={pick.planId} href={`/plans/${plan.id}/`} className="pick-card">
                  <div className={`pick-art pick-art-${idx % 4}`}>
                    <span className="pick-art-title">{pick.label}</span>
                    <div className="pick-mini-card">
                      <div>
                        <span className="pick-mini-name">{provider?.name} · {plan.name}</span>
                        <span className="pick-mini-data">{plan.category === "fibre" ? `${plan.downloadMbps}Mbps FTTH` : plan.dataShort}</span>
                      </div>
                      <span className="pick-mini-price">{formatRM(effectivePrice(plan))}</span>
                    </div>
                  </div>
                  <div className="pick-body">
                    <h3>{pick.kicker}</h3>
                    <p>{pick.reason}</p>
                    <span className="pick-cta">Read full breakdown <ChevronRight size={14} aria-hidden="true" /></span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <div className="section-header-row">
            <div>
              <h2 className="section-title">Malaysia Dual-5G, Fibre &amp; Satellite Network Map</h2>
              <p className="section-sub">A brand logo isn’t always the tower owner — see who runs ULTRA5G, DNB 5G-Advanced, FTTH and Starlink in December 2026.</p>
            </div>
            <Link href="/providers/" className="section-link">All {stats.providers} providers <ArrowRight size={14} aria-hidden="true" /></Link>
          </div>
          <div className="network-grid">
            {catalog.networks.map((net) => {
              const brands = getProvidersByNetwork(net.id);
              return (
                <div key={net.id} className="network-card">
                  <div className="network-card-top">
                    <h3 className="network-name">
                      <span className="network-dot" style={{ background: net.color }} aria-hidden="true" />
                      {net.name}
                    </h3>
                    <span className="network-tech">{net.coverageStat ?? net.technology}</span>
                  </div>
                  <p className="network-summary">{net.summary}</p>
                  <div className="network-brand-pills">
                    {brands.map((brand) => (
                      <Link key={brand.id} href={`/providers/${brand.id}/`} className="network-brand-pill">
                        <ProviderLogo provider={brand} size="sm" />
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <div className="section-header-row">
            <div>
              <h2 className="section-title">Guides &amp; Port-Out Resources</h2>
              <p className="section-sub">Plain-English Malaysian guides on switching telcos (MNP), 5G SA vs NSA, and fibre vs 5G home.</p>
            </div>
            <Link href="/guides/" className="section-link">All {allGuides.length} guides <ArrowRight size={14} aria-hidden="true" /></Link>
          </div>
          <div className="guides-grid">
            {coreGuides.map((guide) => (
              <GuideCard key={guide.slug} guide={guide} />
            ))}
          </div>
          {portOutGuide && (
            <div className="spotlight-banner" style={{ marginTop: 18 }}>
              <div className="spotlight-copy">
                <span className="meta-pill is-top-pick">MNP Switching Guide</span>
                <h3>{portOutGuide.title}</h3>
                <p>{portOutGuide.excerpt}</p>
              </div>
              <Link href={`/guides/${portOutGuide.slug}/`} className="btn btn-primary">
                Read MNP Checklist <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <div className="about-strip">
            <div>
              <span className="meta-pill is-top-pick" style={{ marginBottom: 10, display: "inline-block" }}>
                <ShieldCheck size={12} style={{ display: "inline", marginRight: 4 }} aria-hidden="true" /> Independent &amp; Open Data
              </span>
              <h2 className="section-title" style={{ marginTop: 6 }}>Built to save Malaysians money on telco bills.</h2>
              <p style={{ color: "var(--text-soft)", margin: "8px 0 18px" }}>
                Every plan is normalised into identical fields — standard vs promo price, 6% SST, 5G SA/NSA mode, router rules, upload speeds and direct official source links. Closed telcos like Yoodo and Altel consumer prepaid are clearly flagged so you never compare dead tariffs.
              </p>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <Link href="/methodology/" className="btn btn-primary btn-sm">How We Verify Data</Link>
                <Link href="/providers/#closed-telcos" className="btn btn-secondary btn-sm">Closed Telcos Tracker</Link>
              </div>
            </div>
            <div className="about-stats-grid">
              <div className="stat-box"><strong>{stats.plans}</strong><span>Verified plans</span></div>
              <div className="stat-box"><strong>{stats.activeProviders}</strong><span>Active providers</span></div>
              <div className="stat-box"><strong>{stats.closedProviders}</strong><span>Closed brands tracked</span></div>
              <div className="stat-box"><strong>{stats.sources}</strong><span>Official source links</span></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
