import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check, Info, MapPin } from "lucide-react";
import type { CSSProperties } from "react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PlanCard } from "@/components/plan-card";
import { ProviderMark } from "@/components/provider-mark";
import {
  catalog, effectivePrice, getNetwork, getPlansByProvider, getProvider, getProviderFromPrice, getProvidersByNetwork,
} from "@/lib/catalog";
import { formatRM } from "@/lib/format";
import { siteUrl } from "@/lib/site";
import { CATEGORIES, CATEGORY_META, type Category } from "@/lib/types";

export const dynamicParams = false;

export function generateStaticParams() {
  return catalog.providers.map((provider) => ({ slug: provider.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const provider = getProvider(slug);
  if (!provider) return { title: "Provider not found" };
  const url = `${siteUrl}/providers/${provider.id}/`;
  const description = `${provider.tagline} ${provider.description}`.slice(0, 300);
  return {
    title: `${provider.name} plans, network & profile`,
    description,
    alternates: { canonical: url },
    openGraph: { title: `${provider.name} — network & plans | Sinyal`, description, url, type: "profile" },
  };
}

export default async function ProviderProfilePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const provider = getProvider(slug);
  if (!provider) notFound();
  const plans = getPlansByProvider(provider.id);
  const from = getProviderFromPrice(provider.id);
  const networks = provider.networkIds.map((id) => getNetwork(id)).filter((network) => Boolean(network));
  const groups = CATEGORIES.map((category) => ({ category, plans: plans.filter((plan) => plan.category === category) })).filter((group) => group.plans.length > 0);
  const related = Array.from(new Set(provider.networkIds.flatMap((networkId) => getProvidersByNetwork(networkId).map((item) => item.id))))
    .filter((id) => id !== provider.id)
    .map((id) => getProvider(id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))
    .slice(0, 5);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: provider.name,
    url: provider.officialUrl,
    description: provider.tagline,
    sameAs: [provider.officialUrl],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="container" style={{ paddingTop: 24 }}>
        <section className="profile-hero" style={{ "--brand": provider.color } as CSSProperties} aria-labelledby="provider-title">
          <Breadcrumbs items={[{ label: "Providers", href: "/providers/" }, { label: provider.name }]} />
          <div className="profile-main">
            <div>
              <div className="profile-identity">
                <ProviderMark provider={provider} size="xl" />
                <div>
                  <p className="profile-kicker">{provider.typeLabel}<span className="dot" aria-hidden="true" />{networks.map((network) => network?.shortName).join(" · ")}</p>
                  <h1 id="provider-title">{provider.name}</h1>
                </div>
              </div>
              <p className="profile-tagline">{provider.tagline}</p>
            </div>
            <div className="profile-actions">
              <a href={provider.officialUrl} target="_blank" rel="noopener noreferrer" className="btn btn-lime">Visit official site <ArrowUpRight size={16} aria-hidden="true" /></a>
            </div>
          </div>
          <div className="profile-stats">
            <div className="profile-stat"><strong>{plans.length}</strong><span>{plans.length === 1 ? "plan" : "plans"} in the Sinyal catalog</span></div>
            <div className="profile-stat"><strong>{from !== null ? formatRM(from) : "—"}</strong><span>lowest listed monthly price</span></div>
            <div className="profile-stat"><strong>{groups.length || "—"}</strong><span>{groups.length === 1 ? "category covered" : "categories covered"}</span></div>
            <div className="profile-stat"><strong>{networks.length}</strong><span>{networks.length === 1 ? "network family" : "network families"}</span></div>
          </div>
        </section>

        <div className="profile-body">
          <div className="profile-content">
            <article className="content-card">
              <span className="eyebrow">The big picture</span>
              <h2 style={{ marginTop: 10 }}>Who they are and how they connect</h2>
              <p>{provider.description}</p>
              {networks.map((network) => network ? <p key={network.id}><strong>{network.name}:</strong> {network.description}</p> : null)}
              {provider.kind === "mvno" && <p>As an MVNO, {provider.name} sets its own retail plans, prices and service while relying on a host operator’s radio network. That is why its coverage can mirror the host network while its speed caps, 5G access and extras may differ.</p>}
            </article>

            {groups.length > 0 ? groups.map((group) => (
              <section className="profile-plan-group" key={group.category} aria-labelledby={`group-${group.category}`} style={{ marginTop: 34 }}>
                <div className="group-heading">
                  <div><span className="eyebrow">{CATEGORY_META[group.category].eyebrow}</span><h2 id={`group-${group.category}`} style={{ marginTop: 8 }}>{CATEGORY_META[group.category].plural}</h2></div>
                  <span className="count">{group.plans.length} {group.plans.length === 1 ? "plan" : "plans"}</span>
                </div>
                <div className="plan-grid">{group.plans.map((plan) => <PlanCard key={plan.id} plan={plan} />)}</div>
              </section>
            )) : (
              <div className="empty-state" style={{ marginTop: 28 }}>
                <span className="empty-icon"><Info size={26} aria-hidden="true" /></span>
                <h3>Plan lineup not catalogued yet.</h3>
                <p>We have profiled {provider.name}, but we have not published a complete, source-checked plan lineup for this brand yet. Check the official site for current consumer offers — we would rather show a gap than guess a price.</p>
                <a href={provider.officialUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Check official site <ArrowUpRight size={16} aria-hidden="true" /></a>
              </div>
            )}
          </div>

          <aside className="profile-aside" aria-label="Provider notes and sources">
            <div className="aside-card">
              <h3>Good to know</h3>
              <div className="highlight-list">
                {provider.highlights.map((item) => <div className="highlight-item" key={item}><Check size={15} strokeWidth={2.5} aria-hidden="true" /><span>{item}</span></div>)}
              </div>
            </div>
            <div className="aside-card">
              <h3><MapPin size={16} aria-hidden="true" style={{ display: "inline", verticalAlign: "-2px", marginRight: 5 }} />Coverage &amp; availability</h3>
              <p>{provider.coverageNote}</p>
            </div>
            <div className="aside-card">
              <h3>Sources &amp; official links</h3>
              <div className="aside-source-links">
                {provider.sources.map((source) => (
                  <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer"><span>{source.label}</span><ArrowUpRight size={13} aria-hidden="true" /></a>
                ))}
              </div>
            </div>
            {related.length > 0 && (
              <div className="aside-card">
                <h3>Same network family</h3>
                <div className="aside-source-links">
                  {related.map((item) => (
                    <Link key={item.id} href={`/providers/${item.id}/`}><span>{item.name}</span><ArrowRight size={13} aria-hidden="true" /></Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </>
  );
}
