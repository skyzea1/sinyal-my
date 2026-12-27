import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Award, Check, ChevronRight, Globe, Info, Phone, Radio, Router, ShieldCheck, Smartphone, Wifi } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CompareButton } from "@/components/compare-button";
import { PlanCard } from "@/components/plan-card";
import { PlanCostCalculator } from "@/components/plan-cost-calculator";
import { PlanStickyBar } from "@/components/plan-sticky-bar";
import { ProviderLogo } from "@/components/provider-mark";
import { catalog, effectivePrice, getNetwork, getPlanById, getProvider, getRelatedPlans, hasPromo } from "@/lib/catalog";
import { formatContract, formatDate, formatRM, formatSpeed } from "@/lib/format";
import { CATEGORY_META } from "@/lib/types";

export function generateStaticParams() {
  return catalog.plans.map((plan) => ({ slug: plan.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const plan = getPlanById(slug);
  if (!plan) return { title: "Plan not found" };
  const provider = getProvider(plan.providerId);
  return {
    title: `${provider?.name ?? ""} ${plan.name} — Price, Specs & Cost Breakdown`,
    description: plan.description,
  };
}

export default async function PlanDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const plan = getPlanById(slug);
  if (!plan) notFound();

  const provider = getProvider(plan.providerId);
  const network = getNetwork(plan.networkId);
  const categoryMeta = CATEGORY_META[plan.category];
  const promo = hasPromo(plan);
  const price = effectivePrice(plan);
  const isAnnual = plan.billingCycle === "annual" && typeof plan.annualPrice === "number";
  const related = getRelatedPlans(plan, 4);

  const quickHighlights = plan.category === "fibre"
    ? [
        `${formatSpeed(plan.downloadMbps)} download / ${plan.uploadMbps ? formatSpeed(plan.uploadMbps) : "Check"} upload`,
        plan.routerIncluded ?? plan.hotspotShort ?? "Router included",
        plan.installationFee ?? "Free standard installation",
        formatContract(plan.contractMonths),
      ]
    : plan.category === "home5g"
      ? [
          plan.dataShort ?? "Home broadband data",
          plan.fiveGMode ?? "5G Home",
          plan.hotspotShort ?? "Router terms",
          formatContract(plan.contractMonths),
        ]
      : [
          plan.dataShort ?? "Mobile data",
          `Hotspot: ${plan.hotspotShort ?? "Check terms"}`,
          plan.callsShort ?? "Voice calls",
          `${plan.fiveGMode ?? "5G"} · ${formatContract(plan.contractMonths)}`,
        ];

  return (
    <>
      <section className="detail-hero-band">
        <div className="container">
          <Breadcrumbs
            items={[
              { label: "Plans", href: "/plans/" },
              { label: categoryMeta.label, href: `/plans/?category=${plan.category}` },
              { label: plan.name },
            ]}
          />

          <div className="detail-hero-grid">
            <div>
              <div className="detail-title-row">
                {provider && <ProviderLogo provider={provider} size="lg" />}
                <span className="meta-pill">{categoryMeta.label}</span>
                {plan.featured && <span className="meta-pill is-top-pick">★ Top Pick</span>}
                {plan.fiveGMode && /SA|5G-A/i.test(plan.fiveGMode) && (
                  <span className="meta-pill is-sa">{plan.fiveGMode}</span>
                )}
                {plan.billingCycle === "annual" && <span className="meta-pill is-region">365-Day Annual</span>}
              </div>

              <h1 className="detail-h1">{plan.name}</h1>
              <p className="detail-summary">{plan.tagline}</p>

              <div className="detail-meta-strip">
                <div className="detail-meta-item">
                  <small>Network</small>
                  <strong><Radio size={14} color={network?.color ?? "var(--accent)"} aria-hidden="true" /> {network?.name ?? plan.networkId}</strong>
                </div>
                <div className="detail-meta-item">
                  <small>Contract</small>
                  <strong><ShieldCheck size={14} color="var(--green)" aria-hidden="true" /> {formatContract(plan.contractMonths)}</strong>
                </div>
                <div className="detail-meta-item">
                  <small>Billing</small>
                  <strong>{isAnnual ? "Annual (365 days)" : categoryMeta.label}</strong>
                </div>
                <div className="detail-meta-item">
                  <small>Region</small>
                  <strong>{plan.region ?? "Nationwide"}</strong>
                </div>
              </div>
            </div>

            <aside className="detail-buy-box" aria-label="Plan price and actions">
              <div>
                <div className="buy-box-price-row">
                  <span className="buy-box-price">{isAnnual ? formatRM(plan.annualPrice) : formatRM(price)}</span>
                  <span className="plan-card-unit">{isAnnual ? `/year (${formatRM(price)}/mo)` : "/month"}</span>
                  {promo && !isAnnual && <span className="plan-card-rrp">{formatRM(plan.price)}</span>}
                </div>
                <p style={{ margin: "6px 0 0", fontSize: 12.5, color: "var(--text-muted)" }}>
                  {plan.priceNote ?? (plan.sstIncluded ? "Prepaid rate (tax inclusive/exempt)" : "Standard listed rate · excludes 6% SST")}
                </p>
              </div>

              <ul className="buy-box-highlights">
                {quickHighlights.map((item) => (
                  <li key={item}><Check size={15} aria-hidden="true" /> <span>{item}</span></li>
                ))}
              </ul>

              <div className="buy-box-actions">
                <a href={plan.sourceUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-block">
                  Visit {provider?.name ?? "Provider"} <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <CompareButton planId={plan.id} planName={plan.name} variant="primary" />
              </div>

              <div className="buy-box-source">
                Reviewed {formatDate(catalog.meta.lastReviewed)} · <a href={plan.sourceUrl} target="_blank" rel="noopener noreferrer">Official source</a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <nav className="detail-anchor-bar" aria-label="Plan page sections">
        <div className="container detail-anchor-inner">
          <a href="#overview" className="detail-anchor-link">Description</a>
          <a href="#plan-details" className="detail-anchor-link">Plan Details</a>
          <a href="#cost-breakdown" className="detail-anchor-link">Cost Breakdown</a>
          <a href="#coverage" className="detail-anchor-link">Network &amp; Coverage</a>
          <a href="#related" className="detail-anchor-link">Related Plans</a>
        </div>
      </nav>

      <div className="container detail-main" style={{ paddingBottom: 24 }}>
        {plan.featured && (
          <div className="award-banner">
            <span className="award-icon"><Award size={22} aria-hidden="true" /></span>
            <div>
              <h3>Sinyal Top Pick — Late 2026</h3>
              <p>Selected for strong real-world ringgit value, transparent contract terms and verified network performance in Malaysia.</p>
            </div>
          </div>
        )}

        <section id="overview" className="detail-section">
          <h2>Description</h2>
          <p style={{ color: "var(--text-soft)", fontSize: 15.5, lineHeight: 1.7 }}>{plan.description}</p>
          {plan.notes && (
            <div className="guide-callout">
              <strong><Info size={14} style={{ display: "inline", marginRight: 6 }} aria-hidden="true" />Before You Sign Up</strong>
              <p>{plan.notes}</p>
            </div>
          )}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 14 }}>
            {plan.bestFor.map((tag) => (
              <span key={tag} className="meta-pill is-sa">✓ Best for: {tag}</span>
            ))}
          </div>
        </section>

        <section id="plan-details" className="detail-section">
          <h2>Plan Details</h2>
          <div className="spec-table-card">
            <div className="spec-group-heading">Term &amp; Billing</div>
            <div className="spec-table-row">
              <span className="spec-table-key"><ShieldCheck size={15} aria-hidden="true" /> Contract</span>
              <span className="spec-table-val">{formatContract(plan.contractMonths)}</span>
            </div>
            <div className="spec-table-row">
              <span className="spec-table-key">Billing Cycle</span>
              <span className="spec-table-val">{isAnnual ? `Annual 365-day pass (RM${plan.annualPrice}/year)` : "Monthly / 30-day recurring"}</span>
            </div>
            <div className="spec-table-row">
              <span className="spec-table-key">Lines Included</span>
              <span className="spec-table-val">{plan.linesIncluded ?? 1} {(plan.linesIncluded ?? 1) === 1 ? "line" : "lines"}</span>
            </div>

            <div className="spec-group-heading">Data, Speed &amp; Network</div>
            <div className="spec-table-row">
              <span className="spec-table-key"><Radio size={15} aria-hidden="true" /> Host Network</span>
              <span className="spec-table-val">{network?.name ?? plan.networkId} ({plan.fiveGMode ?? network?.technology})</span>
            </div>
            {plan.category === "fibre" ? (
              <>
                <div className="spec-table-row">
                  <span className="spec-table-key">Download Speed</span>
                  <span className="spec-table-val">{formatSpeed(plan.downloadMbps)}</span>
                </div>
                <div className="spec-table-row">
                  <span className="spec-table-key">Upload Speed</span>
                  <span className="spec-table-val">{plan.uploadMbps ? formatSpeed(plan.uploadMbps) : "Not published"}</span>
                </div>
              </>
            ) : (
              <div className="spec-table-row">
                <span className="spec-table-key">Data &amp; Speed</span>
                <span className="spec-table-val">{plan.dataSummary}</span>
              </div>
            )}
            <div className="spec-table-row">
              <span className="spec-table-key">FUP / Throttling</span>
              <span className="spec-table-val">{plan.fupSummary ?? "See provider terms"}</span>
            </div>

            <div className="spec-group-heading">Hotspot, Router &amp; Hardware</div>
            <div className="spec-table-row">
              <span className="spec-table-key"><Wifi size={15} aria-hidden="true" /> {plan.category === "fibre" ? "Wi-Fi Router" : "Hotspot / Router"}</span>
              <span className="spec-table-val">{plan.hotspotSummary}</span>
            </div>
            <div className="spec-table-row">
              <span className="spec-table-key"><Router size={15} aria-hidden="true" /> Device / Router Policy</span>
              <span className="spec-table-val">{plan.routerPolicy ?? "Standard terms"}</span>
            </div>
            {plan.installationFee && (
              <div className="spec-table-row">
                <span className="spec-table-key">Installation / Hardware Fee</span>
                <span className="spec-table-val">{plan.installationFee}</span>
              </div>
            )}

            {plan.category !== "fibre" && plan.category !== "home5g" && (
              <>
                <div className="spec-group-heading">Calls, SIM &amp; International Roaming</div>
                <div className="spec-table-row">
                  <span className="spec-table-key"><Phone size={15} aria-hidden="true" /> Calls &amp; SMS</span>
                  <span className="spec-table-val">{plan.callsSummary}</span>
                </div>
                <div className="spec-table-row">
                  <span className="spec-table-key"><Smartphone size={15} aria-hidden="true" /> eSIM Support</span>
                  <span className="spec-table-val">{plan.esimAvailable ? "eSIM & Physical SIM supported" : "Physical SIM"}</span>
                </div>
                <div className="spec-table-row">
                  <span className="spec-table-key"><Globe size={15} aria-hidden="true" /> Roaming</span>
                  <span className="spec-table-val">{plan.roamingSummary}</span>
                </div>
              </>
            )}

            <div className="spec-group-heading">Included Perks &amp; Highlights</div>
            <div className="spec-table-row">
              <span className="spec-table-key">Perks</span>
              <span className="spec-table-val">
                <ul style={{ margin: 0, paddingLeft: 18, display: "grid", gap: 4 }}>
                  {plan.perks.map((perk) => <li key={perk}>{perk}</li>)}
                </ul>
              </span>
            </div>
          </div>
        </section>

        <section id="fine-print" className="detail-section">
          <h2>T&amp;C, Fair Usage Policy (FUP) &amp; Fine Print</h2>
          <p style={{ color: "var(--text-muted)", marginTop: -6, marginBottom: 14, fontSize: 14 }}>
            Verified key clauses extracted from {provider?.name ?? "provider"} official Terms &amp; Conditions, Fair Usage Policy, and contract schedules.
          </p>
          <div className="tnc-fineprint-grid">
            <div className="tnc-fineprint-card">
              <small>Post-FUP / Throttle Speed</small>
              <strong>{plan.postFupSpeed ?? provider?.postFupThrottle ?? "Check provider FUP"}</strong>
            </div>
            <div className="tnc-fineprint-card">
              <small>Early Termination Fee (ETF)</small>
              <strong>{plan.etfNote ?? provider?.etfPolicy ?? formatContract(plan.contractMonths)}</strong>
            </div>
            <div className="tnc-fineprint-card">
              <small>Upfront Fees &amp; Deposits</small>
              <strong>{plan.upfrontFees ?? provider?.depositPolicy ?? "Confirm on sign-up"}</strong>
            </div>
            <div className="tnc-fineprint-card">
              <small>Router / SIM-Lock &amp; Abuse Rule</small>
              <strong>{provider?.routerRuleSummary ?? plan.routerPolicy ?? "Standard personal use"}</strong>
            </div>
            {provider?.noticePeriod && (
              <div className="tnc-fineprint-card">
                <small>Cancellation &amp; Notice Period</small>
                <strong>{provider.noticePeriod}</strong>
              </div>
            )}
            {provider?.simRegistrationCap && (
              <div className="tnc-fineprint-card">
                <small>SIM Registration / Eligibility</small>
                <strong>{provider.simRegistrationCap}</strong>
              </div>
            )}
          </div>
          <div className="tnc-checklist">
            <strong style={{ fontSize: 14 }}>Key T&amp;C &amp; FUP Highlights for {plan.name}</strong>
            <ul>
              {(plan.tncHighlights ?? []).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 4 }}>
              <a
                href={plan.tncUrl ?? provider?.tncUrl ?? plan.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
              >
                Read Official {provider?.name ?? "Provider"} T&amp;C / FUP <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <Link href="/guides/how-to-port-out-switch-telco-malaysia/" className="btn btn-ghost-blue btn-sm">
                MNP Port-Out Checklist <ChevronRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section id="cost-breakdown" className="detail-section">
          <h2>Full Cost &amp; Contract Breakdown</h2>
          <p style={{ color: "var(--text-muted)", marginTop: -6, marginBottom: 14, fontSize: 14 }}>
            Estimate your true total spend including promotional expiry, 6% SST and upfront hardware.
          </p>
          <PlanCostCalculator plan={plan} />
        </section>

        {network && provider && (
          <section id="coverage" className="detail-section" style={{ marginBottom: 0 }}>
            <h2>Network &amp; Coverage — {network.name}</h2>
            <div className="coverage-stats-grid">
              <div className="coverage-stat-box">
                <strong>{network.operator}</strong>
                <span>Infrastructure Operator</span>
              </div>
              <div className="coverage-stat-box">
                <strong>{network.technology}</strong>
                <span>Radio / Access Technology</span>
              </div>
              <div className="coverage-stat-box">
                <strong>{network.coverageStat ?? plan.region ?? "Malaysia"}</strong>
                <span>December 2026 Footprint</span>
              </div>
            </div>
            <div className="network-card">
              <p className="network-summary" style={{ color: "var(--text-soft)" }}>{network.description}</p>
              <p className="network-summary"><strong>{provider.name} coverage note:</strong> {provider.coverageNote}</p>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 4 }}>
                <Link href={`/providers/${provider.id}/`} className="btn btn-secondary btn-sm">
                  All {provider.name} Plans <ChevronRight size={14} aria-hidden="true" />
                </Link>
                <a href={provider.officialUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-blue btn-sm">
                  Check Official Coverage <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>
        )}
      </div>

      {related.length > 0 && (
        <section id="related" className="section-block" style={{ scrollMarginTop: 110 }}>
          <div className="container">
            <h2 className="section-title">Similar {categoryMeta.plural}</h2>
            <div className="plan-grid">
              {related.map((item) => (
                <PlanCard key={item.id} plan={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      <PlanStickyBar plan={plan} provider={provider} network={network} price={price} />
    </>
  );
}
