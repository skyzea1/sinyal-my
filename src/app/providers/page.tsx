import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ProviderMark } from "@/components/provider-mark";
import { catalog, getCatalogStats, getNetwork, getPlansByProvider, getProviderFromPrice } from "@/lib/catalog";
import { formatRM } from "@/lib/format";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Malaysian mobile & broadband providers — who runs which network",
  description: "Understand Malaysia’s telcos and MVNOs: host networks, brand types and the plans each provider offers across mobile, 5G home and fibre.",
  alternates: { canonical: `${siteUrl}/providers/` },
  openGraph: { title: "Malaysian mobile & broadband providers | Sinyal", description: "Who runs which network, and where every brand fits.", url: `${siteUrl}/providers/` },
};

export default function ProvidersPage() {
  const stats = getCatalogStats();
  const providers = [...catalog.providers].sort((a, b) => {
    const order = { mno: 0, fibre: 1, mvno: 2 };
    return order[a.kind] - order[b.kind] || getPlansByProvider(b.id).length - getPlansByProvider(a.id).length || a.name.localeCompare(b.name);
  });
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: "Providers" }]} />
          <span className="eyebrow">The network map</span>
          <h1>Know who you’re <span className="serif-accent">really</span> connecting to.</h1>
          <p className="lede">A logo on a SIM is not always the company whose towers carry your traffic. Here is how Malaysia’s host networks, digital brands, MVNOs and fibre providers fit together — and where to find their plans.</p>
          <div className="network-legend" aria-label="Network families">
            {catalog.networks.map((network) => (
              <article className="legend-card" key={network.id} style={{ "--legend-color": network.color } as CSSProperties}>
                <div className="legend-top"><span className="legend-swatch" aria-hidden="true" />{network.name}</div>
                <p>{network.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="provider-directory" aria-labelledby="directory-title">
        <div className="container">
          <div className="directory-head">
            <div><span className="eyebrow">Provider directory</span><h2 id="directory-title">{stats.providers} providers, one clear map.</h2></div>
            <p>Brand colours are illustrative. Network arrangements reviewed December 2026.</p>
          </div>
          <div className="provider-grid">
            {providers.map((provider) => {
              const plans = getPlansByProvider(provider.id);
              const from = getProviderFromPrice(provider.id);
              const networks = provider.networkIds.map((id) => getNetwork(id)).filter((network) => Boolean(network));
              return (
                <Link key={provider.id} href={`/providers/${provider.id}/`} className="provider-card">
                  <div className="provider-card-top"><ProviderMark provider={provider} size="lg" /><span className="provider-kind">{provider.typeLabel}</span></div>
                  <h3>{provider.name}</h3>
                  <p className="provider-card-tagline">{provider.tagline}</p>
                  <div className="provider-card-networks">
                    {networks.map((network) => <span className="network-pill" key={network?.id} style={{ "--pill-color": network?.color } as CSSProperties}><span className="provider-dot" aria-hidden="true" />{network?.shortName}</span>)}
                  </div>
                  <div className="provider-card-foot">
                    <div className="provider-card-stats">
                      {plans.length > 0 ? <><strong>{plans.length}</strong><span>{plans.length === 1 ? "plan" : "plans"}{from !== null ? ` · from ${formatRM(from)}` : ""}</span></> : <span>Profile only · plans not yet catalogued</span>}
                    </div>
                    <span className="provider-card-arrow"><ArrowUpRight size={15} aria-hidden="true" /></span>
                  </div>
                </Link>
              );
            })}
          </div>
          <div style={{ marginTop: 30, display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
            <span className="results-count">Ready to see the prices?</span>
            <Link href="/plans/" className="btn btn-primary btn-sm">Compare all plans <ArrowRight size={15} aria-hidden="true" /></Link>
            <Link href="/guides/umobile-ultra5g-vs-dnb/" className="btn btn-outline btn-sm">Read the 5G network explainer</Link>
          </div>
        </div>
      </section>
    </>
  );
}

export const dynamic = "force-static";
