"use client";

import Link from "next/link";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import { ProviderMark } from "./provider-mark";
import { useCompare } from "./compare-provider";
import { effectivePrice, getNetwork, getProvider, hasPromo } from "@/lib/catalog";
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
  const specs = plan.category === "fibre"
    ? [
        { label: "Download", value: formatSpeed(plan.downloadMbps) },
        { label: "Upload", value: plan.uploadMbps ? formatSpeed(plan.uploadMbps) : "Not published" },
        { label: "Contract", value: formatContract(plan.contractMonths) },
        { label: "Home Wi-Fi", value: plan.hotspotShort ?? plan.hotspotSummary },
      ]
    : [
        { label: "Data", value: plan.dataShort ?? plan.dataSummary },
        { label: "Hotspot", value: plan.hotspotShort ?? plan.hotspotSummary },
        { label: "Contract", value: formatContract(plan.contractMonths) },
        { label: "Calls", value: plan.callsShort ?? plan.callsSummary },
      ];
  const perks = plan.perks.slice(0, 2);

  return (
    <article className={`plan-card ${selected ? "is-selected" : ""}`.trim()} data-plan-id={plan.id} data-category={plan.category} data-provider={plan.providerId}>
      <div className="plan-card-top">
        <div className="plan-provider">
          <ProviderMark provider={provider} size="sm" />
          <div className="plan-provider-text">
            <span className="plan-provider-name">{provider.name}</span>
            <span className="plan-provider-network">{network?.shortName ?? "Plan"}{plan.is5g && plan.category !== "fibre" ? " · 5G" : ""}</span>
          </div>
        </div>
        <span className="plan-type-badge" style={{ background: category.softColor, color: category.color }}>{category.label}</span>
      </div>

      <h3><Link href={`/plans/${plan.id}/`}>{plan.name}</Link></h3>
      <p className="plan-tagline">{plan.tagline}</p>

      <div className="plan-price">
        <span className="amount">{formatRM(price)}</span>
        <span className="per">/month</span>
        {promo && <span className="was">{formatRM(plan.price)}</span>}
      </div>
      {promo && plan.priceNote && <p className="plan-promo-note">{plan.priceNote}</p>}

      <dl className="plan-specs">
        {specs.map((spec) => (
          <div className="plan-spec" key={spec.label}>
            <dt className="plan-spec-label">{spec.label}</dt>
            <dd className="plan-spec-value">{spec.value}</dd>
          </div>
        ))}
      </dl>

      <ul className="plan-perks" aria-label="Plan highlights">
        {perks.map((perk) => (
          <li className="plan-perk" key={perk}><Check size={13} strokeWidth={2.6} aria-hidden="true" /><span>{perk}</span></li>
        ))}
      </ul>

      <div className="plan-card-footer">
        <Link href={`/plans/${plan.id}/`} className="plan-view">View details <ArrowUpRight size={14} aria-hidden="true" /></Link>
        <button
          type="button"
          className={`compare-toggle ${selected ? "is-selected" : ""}`.trim()}
          onClick={() => toggle(plan.id)}
          aria-pressed={selected}
          aria-label={selected ? `Added: remove ${plan.name} from comparison` : `Compare: add ${plan.name} to comparison`}
        >
          {selected ? <Check size={14} strokeWidth={2.6} aria-hidden="true" /> : <Plus size={14} strokeWidth={2.6} aria-hidden="true" />}
          {selected ? "Added" : "Compare"}
        </button>
      </div>
    </article>
  );
}
