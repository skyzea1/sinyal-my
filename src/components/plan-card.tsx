"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Plus, X } from "lucide-react";
import { ProviderMark } from "./provider-mark";
import { useCompare } from "./compare-provider";
import { effectivePrice, getNetwork, getProvider, hasPromo } from "@/lib/catalog";
import { providerAccent } from "@/lib/brand";
import { formatContract, formatRM, formatSpeed } from "@/lib/format";
import { CATEGORY_META, type Plan } from "@/lib/types";

export function PlanCard({ plan }: { plan: Plan }) {
  const { isSelected, toggle } = useCompare();
  const provider = getProvider(plan.providerId);
  const network = getNetwork(plan.networkId);
  if (!provider) return null;

  const category = CATEGORY_META[plan.category];
  const selected = isSelected(plan.id);
  const price = effectivePrice(plan);
  const promo = hasPromo(plan);
  const isFibre = plan.category === "fibre";
  const accent = providerAccent(provider);
  const dataHeadline = isFibre ? formatSpeed(plan.downloadMbps) : (plan.dataShort ?? plan.dataSummary);
  const dataSub = isFibre
    ? (plan.uploadMbps ? `${formatSpeed(plan.uploadMbps)} upload speed` : "Upload speed not published")
    : (plan.dataUnlimited ? "Unlimited data allowance" : "High-speed data allowance");
  const features = [
    { label: `${isFibre ? "Home Wi-Fi" : "Hotspot"}: ${plan.hotspotShort ?? plan.hotspotSummary}`, ok: plan.hotspotIncluded },
    { label: `Calls: ${plan.callsShort ?? plan.callsSummary}`, ok: plan.callsIncluded },
    { label: `Contract: ${formatContract(plan.contractMonths)}`, ok: plan.contractMonths !== null },
    { label: isFibre ? "Fibre broadband" : (plan.is5g ? "5G network included" : "5G not confirmed"), ok: isFibre || plan.is5g },
    { label: plan.roamingIncluded ? "Roaming included" : "Roaming not included", ok: plan.roamingIncluded },
  ];

  return (
    <article
      className={`plan-card ${selected ? "is-selected" : ""}`.trim()}
      style={{ "--accent": accent } as CSSProperties}
      data-plan-id={plan.id}
      data-category={plan.category}
      data-provider={plan.providerId}
    >
      <div className="plan-card-band">
        <ProviderMark provider={provider} size="sm" className="mark-on-accent" />
        <span className="plan-card-brand">{provider.name}</span>
        <span className="plan-card-category">{category.label}</span>
      </div>
      <div className="plan-card-inner">
        <div className="plan-card-meta">
          <span>{network?.shortName ?? "Plan"}{plan.is5g && !isFibre ? " · 5G" : ""}</span>
          {plan.featured && <span className="plan-featured-flag">Top pick</span>}
        </div>
        <h3><Link href={`/plans/${plan.id}/`}>{plan.name}</Link></h3>
        <p className="plan-tagline">{plan.tagline}</p>

        <div className="plan-price-row">
          <div className="plan-price">
            <span className="amount">{formatRM(price)}</span>
            <span className="per">/mo</span>
            {promo && <span className="was">{formatRM(plan.price)}</span>}
          </div>
        </div>
        {promo && (
          <div className="plan-promo-row">
            <span className="plan-promo-pill">Save {formatRM(plan.price - price)}/mo</span>
            {plan.priceNote && <span className="plan-promo-note">{plan.priceNote}</span>}
          </div>
        )}

        <div className="plan-data-headline">{dataHeadline}</div>
        <div className="plan-data-sub">{dataSub}</div>

        <ul className="plan-feature-list" aria-label="Plan highlights">
          {features.map((feature) => (
            <li className={`plan-feature ${feature.ok ? "is-yes" : "is-no"}`.trim()} key={feature.label}>
              {feature.ok ? <Check size={15} strokeWidth={2.6} aria-hidden="true" /> : <X size={15} strokeWidth={2.4} aria-hidden="true" />}
              <span>{feature.label}</span>
            </li>
          ))}
        </ul>

        <div className="plan-card-actions">
          <Link href={`/plans/${plan.id}/`} className="plan-view">See Full Details</Link>
          <a href={plan.sourceUrl} target="_blank" rel="noopener noreferrer" className="btn btn-blue btn-block plan-buy-btn">
            View at {provider.name} <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <button
            type="button"
            className={`compare-toggle ${selected ? "is-selected" : ""}`.trim()}
            onClick={() => toggle(plan.id)}
            aria-pressed={selected}
            aria-label={selected ? `Added to Comparison: remove ${plan.name}` : `Add to Comparison: ${plan.name}`}
          >
            {selected ? <Check size={14} strokeWidth={2.6} aria-hidden="true" /> : <Plus size={14} strokeWidth={2.6} aria-hidden="true" />}
            {selected ? "Added to Comparison" : "Add to Comparison"}
          </button>
        </div>
      </div>
    </article>
  );
}
