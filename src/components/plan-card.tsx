import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight, Check, Globe, Phone, Radio, Router, ShieldCheck, Smartphone, Wifi, X } from "lucide-react";
import type { Plan } from "@/lib/types";
import { effectivePrice, getNetwork, getProvider, hasPromo } from "@/lib/catalog";
import { formatContract, formatRM, formatSpeed, withTax } from "@/lib/format";
import { ProviderLogo } from "./provider-mark";
import { CompareButton } from "./compare-button";

interface PlanCardProps {
  plan: Plan;
  includeSst?: boolean;
}

export function PlanCard({ plan, includeSst = false }: PlanCardProps) {
  const provider = getProvider(plan.providerId);
  const network = getNetwork(plan.networkId);
  const promo = hasPromo(plan);
  const rawPrice = effectivePrice(plan);
  const displayPrice = withTax(rawPrice, plan.sstIncluded, includeSst);
  const displayStandard = withTax(plan.price, plan.sstIncluded, includeSst);
  const savings = promo ? Math.round(plan.price - rawPrice) : 0;
  const brandColor = provider?.color ?? "#3b9eff";
  const isAnnual = plan.billingCycle === "annual" && typeof plan.annualPrice === "number";
  const isSatellite = plan.networkId === "satellite";

  const badgeLabel = plan.category === "fibre"
    ? "FIBRE"
    : isSatellite
      ? "SATELLITE"
      : plan.category === "home5g"
        ? "5G HOME"
        : isAnnual
          ? "365-DAY"
          : plan.category.toUpperCase();

  const taxLabel = plan.sstIncluded
    ? "incl. tax"
    : includeSst
      ? "incl. 6% SST"
      : "+ 6% SST";

  const dataHeadline = plan.category === "fibre"
    ? formatSpeed(plan.downloadMbps)
    : isAnnual && !plan.dataGb
      ? "365-Day SIM"
      : plan.dataUnlimited
        ? "Unlimited"
        : plan.dataShort ?? "Check data";

  const dataSub = plan.category === "fibre"
    ? (plan.uploadMbps ? `${formatSpeed(plan.uploadMbps)} upload · no data cap` : "Unlimited fibre · no data cap")
    : isAnnual
      ? `${plan.dataShort ?? "365-day validity"}${plan.postFupSpeed ? ` · ${plan.postFupSpeed}` : ""}`
      : plan.dataUnlimited
        ? (plan.postFupSpeed ?? plan.fupSummary ?? "Unlimited high-speed data")
        : `${plan.dataShort ?? "High-speed"}${plan.postFupSpeed ? ` · ${plan.postFupSpeed}` : ""}`;

  return (
    <article
      className="plan-card"
      data-category={plan.category}
      data-plan-id={plan.id}
      style={{ "--brand": brandColor } as CSSProperties}
    >
      <div className="plan-card-header">
        {provider ? <ProviderLogo provider={provider} size="sm" variant="mono" /> : <strong>{plan.providerId}</strong>}
        <span className="plan-card-badge">{badgeLabel}</span>
      </div>

      <div className="plan-card-body">
        <div className="plan-card-meta-row">
          {plan.category !== "fibre" && plan.category !== "home5g" && (
            <span className="meta-pill">{(plan.linesIncluded ?? 1) > 1 ? `${plan.linesIncluded} lines` : "1 line"}</span>
          )}
          {plan.featured && <span className="meta-pill is-top-pick">★ Top Pick</span>}
          {plan.fiveGMode && /SA|5G-A/i.test(plan.fiveGMode) && (
            <span className="meta-pill is-sa">{plan.fiveGMode}</span>
          )}
          {plan.region && /borneo|sabah/i.test(plan.region) && (
            <span className="meta-pill is-region">Borneo</span>
          )}
        </div>

        <div>
          <h3 className="plan-card-title">
            <Link href={`/plans/${plan.id}/`}>{plan.name}</Link>
          </h3>
          <p className="plan-card-coverage">
            {network ? `${network.name} coverage` : "Malaysia coverage"}
          </p>
        </div>

        <div className="plan-card-price-row">
          <span className="plan-card-price">
            {isAnnual ? formatRM(plan.annualPrice) : formatRM(displayPrice)}
          </span>
          <span className="plan-card-unit">
            {isAnnual ? `/yr (${formatRM(rawPrice)}/mo)` : `/mo · ${taxLabel}`}
          </span>
          {promo && !isAnnual && (
            <span className="plan-card-rrp">{formatRM(displayStandard)}</span>
          )}
        </div>

        {promo && (
          <div className="plan-promo-pill">
            Save RM{savings}/mo{plan.promoMonths ? ` for ${plan.promoMonths} months` : " · promo rate"}
          </div>
        )}

        <div className="plan-card-divider" />

        <div className="plan-data-block">
          <span className="plan-data-headline">{dataHeadline}</span>
          <span className="plan-data-sub">{dataSub}</span>
        </div>

        <div className="plan-spec-groups">
          {plan.category === "fibre" ? (
            <>
              <div className="plan-spec-group">
                <div className="plan-spec-row">
                  <Wifi size={14} className="plan-spec-icon is-good" aria-hidden="true" />
                  <span>{plan.routerIncluded ?? plan.hotspotShort ?? "Router included"}</span>
                </div>
                <div className="plan-spec-row">
                  <Check size={14} className="plan-spec-icon is-good" aria-hidden="true" />
                  <span>{plan.installationFee ?? "Free standard installation"}</span>
                </div>
              </div>
              <div className="plan-spec-group">
                <div className="plan-spec-row">
                  <ShieldCheck size={14} className="plan-spec-icon" aria-hidden="true" />
                  <span>{formatContract(plan.contractMonths)}</span>
                </div>
                <div className="plan-spec-row is-muted">
                  <Radio size={14} className="plan-spec-icon" aria-hidden="true" />
                  <span>{plan.region ?? "Selected fibre areas"}</span>
                </div>
              </div>
            </>
          ) : plan.category === "home5g" ? (
            <>
              <div className="plan-spec-group">
                <div className="plan-spec-row">
                  <Router size={14} className={`plan-spec-icon${plan.hotspotIncluded ? " is-good" : ""}`} aria-hidden="true" />
                  <span>{plan.hotspotShort ?? plan.routerIncluded ?? "Check router"}</span>
                </div>
                <div className="plan-spec-row">
                  <Radio size={14} className="plan-spec-icon is-good" aria-hidden="true" />
                  <span>{plan.fiveGMode ?? "5G Home"} · {plan.routerPolicy ?? "Home router"}</span>
                </div>
              </div>
              <div className="plan-spec-group">
                <div className="plan-spec-row">
                  <ShieldCheck size={14} className={`plan-spec-icon${plan.contractMonths === 0 ? " is-good" : ""}`} aria-hidden="true" />
                  <span>{formatContract(plan.contractMonths)}</span>
                </div>
                <div className="plan-spec-row is-muted">
                  <Globe size={14} className="plan-spec-icon" aria-hidden="true" />
                  <span>{plan.region ?? "Nationwide"}</span>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="plan-spec-group">
                <div className="plan-spec-row">
                  <Radio size={14} className={`plan-spec-icon${plan.is5g ? " is-good" : ""}`} aria-hidden="true" />
                  <span>{plan.fiveGMode ?? (plan.is5g ? "5G Ready" : "4G Only")}</span>
                </div>
                <div className="plan-spec-row">
                  <Wifi size={14} className={`plan-spec-icon${plan.hotspotIncluded ? " is-good" : ""}`} aria-hidden="true" />
                  <span>Hotspot: {plan.hotspotShort ?? "Check terms"}</span>
                </div>
                {plan.routerPolicy === "Router / MiFi Allowed" && (
                  <div className="plan-spec-row">
                    <Router size={14} className="plan-spec-icon is-good" aria-hidden="true" />
                    <span>5G Router / MiFi allowed</span>
                  </div>
                )}
              </div>
              <div className="plan-spec-group">
                <div className={`plan-spec-row${plan.callsIncluded ? "" : " is-muted"}`}>
                  <Phone size={14} className={`plan-spec-icon${plan.callsIncluded ? " is-good" : ""}`} aria-hidden="true" />
                  <span>{plan.callsShort ?? "Check calls"}</span>
                </div>
                <div className={`plan-spec-row${plan.esimAvailable ? "" : " is-muted"}`}>
                  <Smartphone size={14} className={`plan-spec-icon${plan.esimAvailable ? " is-good" : ""}`} aria-hidden="true" />
                  <span>{plan.esimAvailable ? "eSIM & Physical SIM" : "Physical SIM"}</span>
                </div>
              </div>
              <div className="plan-spec-group">
                <div className="plan-spec-row">
                  <ShieldCheck size={14} className={`plan-spec-icon${plan.contractMonths === 0 ? " is-good" : ""}`} aria-hidden="true" />
                  <span>{formatContract(plan.contractMonths)}</span>
                </div>
                <div className={`plan-spec-row${plan.roamingIncluded ? "" : " is-muted"}`}>
                  {plan.roamingIncluded ? (
                    <Globe size={14} className="plan-spec-icon is-good" aria-hidden="true" />
                  ) : (
                    <X size={14} className="plan-spec-icon" aria-hidden="true" />
                  )}
                  <span>{plan.roamingIncluded ? "Roaming data included" : "No bundled roaming"}</span>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="plan-card-footer">
          <Link href={`/plans/${plan.id}/`} className="plan-details-link">
            See Full Details
          </Link>
          <a
            href={plan.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-block btn-sm"
          >
            Visit {provider?.name ?? "Provider"} <ArrowRight size={14} aria-hidden="true" />
          </a>
          <CompareButton planId={plan.id} planName={plan.name} variant="card" />
        </div>
      </div>
    </article>
  );
}
