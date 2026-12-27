import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PlanCard } from "@/components/plan-card";
import { ProviderLogo } from "@/components/provider-mark";
import { catalog, getNetwork, getPlansByProvider, getProvider, getProviderFromPrice } from "@/lib/catalog";
import { formatRM } from "@/lib/format";
import { CATEGORIES, CATEGORY_META } from "@/lib/types";

export function generateStaticParams() {
  return catalog.providers.map((provider) => ({ slug: provider.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const provider = getProvider(slug);
  if (!provider) return { title: "Provider not found" };
  return { title: `${provider.name} Plans, Coverage & Network`, description: provider.tagline };
}

export default async function ProviderDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const provider = getProvider(slug);
  if (!provider) notFound();

  const plans = getPlansByProvider(provider.id);
  const minPrice = getProviderFromPrice(provider.id);
  const networks = provider.networkIds.map((id) => getNetwork(id)).filter((n): n is NonNullable<typeof n> => Boolean(n));

  return (
    <>
      <section className="detail-hero-band">
        <div className="container">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Providers", href: "/providers/" }, { label: provider.name }]} />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 20, flexWrap: "wrap" }}>
            <div>
              <div className="detail-title-row">
                <ProviderLogo provider={provider} size="lg" />
                <span className={`provider-status-pill ${provider.status === "dormant" ? "is-dormant" : "is-active"}`}>
                  {provider.status === "dormant" ? "Dormant / Legacy" : provider.status === "partner" ? "Community Partner" : "Active"}
                </span>
              </div>
              <h1 className="detail-h1">{provider.name}</h1>
              <p className="detail-summary">{provider.tagline}</p>
            </div>
            <a href={provider.officialUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Visit official site <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>

          <div className="detail-meta-strip">
            <div className="detail-meta-item"><small>Type</small><strong>{provider.typeLabel}</strong></div>
            <div className="detail-meta-item"><small>Catalogued Plans</small><strong>{plans.length}</strong></div>
            <div className="detail-meta-item"><small>Starting Price</small><strong>{minPrice ? `${formatRM(minPrice)}/mo` : "Not ranked"}</strong></div>
            <div className="detail-meta-item"><small>Networks</small><strong>{networks.map((n) => n.shortName).join(" · ")}</strong></div>
          </div>
        </div>
      </section>

      <div className="container" style={{ padding: "32px 20px 64px" }}>
        <div className="network-grid" style={{ marginBottom: 36 }}>
          <div className="network-card">
            <h2 className="section-title" style={{ fontSize: 19 }}>Overview &amp; Infrastructure</h2>
            <p className="network-summary" style={{ color: "var(--text-soft)" }}>{provider.description}</p>
            <p className="network-summary"><strong>Coverage note:</strong> {provider.coverageNote}</p>
          </div>
          <div className="network-card">
            <h2 className="section-title" style={{ fontSize: 19 }}>Key Highlights</h2>
            <ul className="buy-box-highlights">
              {provider.highlights.map((h) => (
                <li key={h}><Check size={15} aria-hidden="true" /> <span>{h}</span></li>
              ))}
            </ul>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 8 }}>
              {provider.sources.map((s) => (
                <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                  {s.label} <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {provider.fupPolicySummary && (
          <section className="detail-section" style={{ marginBottom: 36 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap", marginBottom: 14 }}>
              <h2 className="section-title" style={{ margin: 0, fontSize: 20 }}>T&amp;C, Fair Usage Policy (FUP) &amp; Contract Rules</h2>
              {provider.tncUrl && (
                <a href={provider.tncUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                  Official T&amp;C / FUP <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}
            </div>
            <div className="tnc-fineprint-grid">
              <div className="tnc-fineprint-card">
                <small>Post-FUP Throttle Speed</small>
                <strong>{provider.postFupThrottle ?? "Check official FUP"}</strong>
              </div>
              <div className="tnc-fineprint-card">
                <small>Early Termination Policy (ETF)</small>
                <strong>{provider.etfPolicy ?? "Check contract terms"}</strong>
              </div>
              <div className="tnc-fineprint-card">
                <small>Deposits &amp; Upfront Fees</small>
                <strong>{provider.depositPolicy ?? "Check sign-up terms"}</strong>
              </div>
              <div className="tnc-fineprint-card">
                <small>Router / SIM-Lock Policy</small>
                <strong>{provider.routerRuleSummary ?? "Standard personal use"}</strong>
              </div>
              <div className="tnc-fineprint-card">
                <small>Fair Usage Policy (FUP) Summary</small>
                <strong>{provider.fupPolicySummary}</strong>
              </div>
              <div className="tnc-fineprint-card">
                <small>Notice Period &amp; SIM Cap</small>
                <strong>{[provider.noticePeriod, provider.simRegistrationCap].filter(Boolean).join(" · ")}</strong>
              </div>
            </div>
          </section>
        )}

        {plans.length === 0 ? (
          <div className="spotlight-banner">
            <div className="spotlight-copy">
              <h3>No active plans ranked for {provider.name}</h3>
              <p>{provider.description}</p>
            </div>
            <Link href="/plans/" className="btn btn-primary">Browse Active Plans</Link>
          </div>
        ) : (
          CATEGORIES.map((cat) => {
            const group = plans.filter((p) => p.category === cat);
            if (group.length === 0) return null;
            return (
              <section key={cat} style={{ marginBottom: 36 }}>
                <h2 className="section-title">{CATEGORY_META[cat].plural} ({group.length})</h2>
                <div className="plan-grid">
                  {group.map((plan) => <PlanCard key={plan.id} plan={plan} />)}
                </div>
              </section>
            );
          })
        )}
      </div>
    </>
  );
}
