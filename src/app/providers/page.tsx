import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, ArrowRight, ChevronRight } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ProviderLogo } from "@/components/provider-mark";
import { catalog, getClosedProviders, getPlansByProvider, getProvider, getProviderFromPrice, getProvidersByNetwork } from "@/lib/catalog";
import { formatRM } from "@/lib/format";

export const metadata: Metadata = {
  title: "Malaysian Telcos, MVNOs, Fibre ISPs & Closed Brands (2026)",
  description: "Directory of all 25 Malaysian mobile operators, MVNOs, fibre broadband ISPs and Starlink — plus a verified registry of closed and dormant telco brands.",
};

export default function ProvidersPage() {
  const active = catalog.providers.filter((p) => (p.status ?? "active") === "active");
  const partnerOrDormant = catalog.providers.filter((p) => p.status === "partner" || p.status === "dormant");
  const closed = getClosedProviders();

  return (
    <div className="explorer-page">
      <div className="container">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Providers & Networks" }]} />
        <div className="explorer-header" style={{ textAlign: "left", marginBottom: 28 }}>
          <h1>Malaysian Telcos, Fibre ISPs &amp; Network Map</h1>
          <p style={{ margin: 0 }}>
            {active.length} active consumer providers across U Mobile ULTRA5G, DNB 5G-Advanced, FTTH Fibre and Starlink — plus transparent status tracking for dormant and closed Malaysian telcos.
          </p>
        </div>

        <section style={{ marginBottom: 42 }}>
          <h2 className="section-title">Malaysia’s Four Infrastructure Layers (Dec 2026)</h2>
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
                  <p className="network-summary" style={{ color: "var(--text-soft)" }}>{net.description}</p>
                  <div className="network-brand-pills">
                    {brands.map((b) => (
                      <Link key={b.id} href={`/providers/${b.id}/`} className="network-brand-pill">
                        <ProviderLogo provider={b} size="sm" />
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section style={{ marginBottom: 42 }}>
          <h2 className="section-title">Active Providers ({active.length})</h2>
          <div className="provider-grid">
            {active.map((provider) => {
              const plans = getPlansByProvider(provider.id);
              const minPrice = getProviderFromPrice(provider.id);
              return (
                <Link key={provider.id} href={`/providers/${provider.id}/`} className="provider-card">
                  <div className="provider-card-top">
                    <ProviderLogo provider={provider} size="md" />
                    <span className="provider-status-pill is-active">Active</span>
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 600, color: "var(--accent)" }}>{provider.typeLabel}</span>
                  <p style={{ margin: 0, fontSize: 13.5, color: "var(--text-muted)", flex: 1 }}>{provider.tagline}</p>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 10, borderTop: "1px solid var(--border)", fontSize: 13 }}>
                    <span><strong>{plans.length}</strong> plans{minPrice ? ` · from ${formatRM(minPrice)}` : ""}</span>
                    <span style={{ color: "var(--accent)", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 3 }}>View <ChevronRight size={14} aria-hidden="true" /></span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {partnerOrDormant.length > 0 && (
          <section style={{ marginBottom: 42 }}>
            <h2 className="section-title">Partner &amp; Dormant MVNOs ({partnerOrDormant.length})</h2>
            <p className="section-sub" style={{ marginBottom: 16 }}>Tracked for completeness, but excluded from live plan rankings to avoid duplicate or outdated legacy tariffs.</p>
            <div className="provider-grid">
              {partnerOrDormant.map((provider) => (
                <Link key={provider.id} href={`/providers/${provider.id}/`} className="provider-card">
                  <div className="provider-card-top">
                    <ProviderLogo provider={provider} size="md" />
                    <span className="provider-status-pill is-dormant">{provider.status === "partner" ? "Partner" : "Dormant"}</span>
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 600, color: "var(--text-muted)" }}>{provider.typeLabel}</span>
                  <p style={{ margin: 0, fontSize: 13.5, color: "var(--text-muted)" }}>{provider.tagline}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        <section id="closed-telcos" style={{ scrollMarginTop: 90 }}>
          <div className="section-header-row">
            <div>
              <h2 className="section-title" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                <AlertTriangle size={20} color="var(--red)" aria-hidden="true" /> Closed &amp; Discontinued Malaysian Telcos ({closed.length})
              </h2>
              <p className="section-sub">Brands that have shut down, exited consumer mobile, or merged — with verified alternatives.</p>
            </div>
          </div>
          <div className="closed-grid">
            {closed.map((item) => {
              const replacement = getProvider(item.replacementProviderId);
              return (
                <div key={item.id} className="closed-card">
                  <div className="closed-card-top">
                    <h3>{item.name}</h3>
                    <span className="provider-status-pill is-closed">{item.status} · {item.closedDate}</span>
                  </div>
                  <p><strong>Former network:</strong> {item.formerHost}</p>
                  <p>{item.reason}</p>
                  <p style={{ color: "var(--text-soft)" }}>{item.migrationNote}</p>
                  {replacement && (
                    <div style={{ marginTop: 4 }}>
                      <Link href={`/providers/${replacement.id}/`} className="section-link">
                        Compare active alternative: {replacement.name} <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
