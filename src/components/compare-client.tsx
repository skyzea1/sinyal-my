"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Fragment, useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Plus, Share2, Trash2, X } from "lucide-react";
import { useCompare } from "./compare-provider";
import { ProviderLogo } from "./provider-mark";
import { catalog, effectivePrice, getNetwork, getPlanById, getProvider } from "@/lib/catalog";
import { MAX_COMPARE, parseCompareParam } from "@/lib/compare";
import { formatContract, formatRM, formatSpeed } from "@/lib/format";
import { CATEGORY_META, type Plan } from "@/lib/types";

const validIds = new Set(catalog.plans.map((p) => p.id));

export function CompareClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { items, hydrated, remove, clear, replace } = useCompare();
  const [diffOnly, setDiffOnly] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const raw = searchParams.get("ids");
    if (raw) {
      const parsed = parseCompareParam(raw, validIds);
      if (parsed.length > 0 && parsed.join(",") !== items.join(",")) {
        replace(parsed);
      }
    }
  }, [searchParams, items, replace]);

  const plans = useMemo(
    () => items.map((id) => getPlanById(id)).filter((p): p is Plan => Boolean(p)),
    [items]
  );

  const lowestPrice = plans.length > 1 ? Math.min(...plans.map(effectivePrice)) : null;

  const handleShare = async () => {
    const url = `${window.location.origin}${window.location.pathname}?ids=${items.join(",")}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      router.replace(`?ids=${items.join(",")}`);
    }
  };

  if (!hydrated) {
    return <div className="container compare-page">Loading comparison…</div>;
  }

  if (plans.length === 0) {
    const starters = catalog.plans.filter((p) => p.featured).slice(0, 3);
    return (
      <div className="container compare-page">
        <div className="explorer-header">
          <h1>Compare Plans Side by Side</h1>
          <p>Add up to {MAX_COMPARE} Malaysian mobile, 5G home, fibre or Starlink plans to inspect specs, 5G SA, router policies and true cost side by side.</p>
        </div>
        <div className="spotlight-banner" style={{ justifyContent: "center", textAlign: "center" }}>
          <div className="spotlight-copy">
            <h3>Your comparison tray is empty</h3>
            <p>Browse the explorer and click “Add to Comparison” on any plan card, or load a popular starter comparison below.</p>
            <div style={{ display: "flex", justifyContent: "center", gap: 10, flexWrap: "wrap", marginTop: 16 }}>
              <Link href="/plans/" className="btn btn-primary"><Plus size={15} aria-hidden="true" /> Browse All Plans</Link>
              <button type="button" className="btn btn-secondary" onClick={() => replace(starters.map((p) => p.id))}>
                Load Top Picks Comparison
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const rows: { section?: string; label: string; values: string[]; bestIdx?: number }[] = [
    { section: "Pricing & Terms", label: "Monthly Price", values: plans.map((p) => p.billingCycle === "annual" && p.annualPrice ? `RM${p.annualPrice}/yr (${formatRM(effectivePrice(p))}/mo)` : `${formatRM(effectivePrice(p))}/mo`), bestIdx: lowestPrice !== null ? plans.findIndex((p) => effectivePrice(p) === lowestPrice) : undefined },
    { label: "Standard Price", values: plans.map((p) => `${formatRM(p.price)}/mo`) },
    { label: "Tax (6% SST)", values: plans.map((p) => (p.sstIncluded ? "Included / Prepaid exempt" : "Excludes 6% SST")) },
    { label: "Contract", values: plans.map((p) => formatContract(p.contractMonths)) },
    { label: "Category", values: plans.map((p) => CATEGORY_META[p.category].label) },
    { section: "Network & Data", label: "Host Network", values: plans.map((p) => getNetwork(p.networkId)?.name ?? p.networkId) },
    { label: "5G / Access Tech", values: plans.map((p) => p.fiveGMode ?? "Standard") },
    { label: "Data / Speed", values: plans.map((p) => p.category === "fibre" ? `${formatSpeed(p.downloadMbps)} down / ${p.uploadMbps ? formatSpeed(p.uploadMbps) : "Check"} up` : (p.dataShort ?? p.dataSummary)) },
    { label: "FUP Policy", values: plans.map((p) => p.fupSummary ?? "Standard terms") },
    { label: "Post-FUP Speed", values: plans.map((p) => p.postFupSpeed ?? "Check T&C") },
    { section: "Hotspot, Hardware & Features", label: "Hotspot / Router", values: plans.map((p) => p.hotspotShort ?? p.hotspotSummary) },
    { label: "Router / MiFi Policy", values: plans.map((p) => p.routerPolicy ?? "Check terms") },
    { label: "Calls & SMS", values: plans.map((p) => p.callsShort ?? "N/A") },
    { label: "eSIM Support", values: plans.map((p) => p.category === "fibre" || p.networkId === "satellite" ? "N/A" : (p.esimAvailable ? "Yes" : "Physical SIM")) },
    { label: "Roaming", values: plans.map((p) => p.roamingSummary) },
    { label: "Region", values: plans.map((p) => p.region ?? "Nationwide") },
    { section: "T&C, ETF & Deposits", label: "Early Termination (ETF)", values: plans.map((p) => p.etfNote ?? "Check contract") },
    { label: "Upfront / Deposits", values: plans.map((p) => p.upfrontFees ?? "Check provider") },
  ];

  return (
    <div className="container compare-page">
      <div className="explorer-header" style={{ textAlign: "left" }}>
        <h1>Compare Plans Side by Side</h1>
        <p style={{ margin: 0 }}>Comparing {plans.length} of up to {MAX_COMPARE} Malaysian plans.</p>
      </div>

      <div className="compare-toolbar">
        <button type="button" className={`filter-pill-btn${diffOnly ? " is-active" : ""}`} onClick={() => setDiffOnly((v) => !v)}>
          {diffOnly ? "Showing differences only" : "Highlight differences only"}
        </button>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <Link href="/plans/" className="btn btn-secondary btn-sm"><Plus size={14} aria-hidden="true" /> Add another plan</Link>
          <button type="button" className="btn btn-secondary btn-sm" onClick={handleShare}>
            <Share2 size={14} aria-hidden="true" /> {copied ? "Link copied!" : "Share comparison"}
          </button>
          <button type="button" className="btn btn-secondary btn-sm" onClick={clear}>
            <Trash2 size={14} aria-hidden="true" /> Clear all
          </button>
        </div>
      </div>

      <div className="compare-table-wrap">
        <table className="compare-table">
          <thead>
            <tr>
              <th className="row-label">Plan</th>
              {plans.map((plan) => {
                const prov = getProvider(plan.providerId);
                return (
                  <th key={plan.id} className="plan-col">
                    <div style={{ display: "grid", gap: 8 }}>
                      {prov && <ProviderLogo provider={prov} size="sm" />}
                      <strong style={{ fontSize: 15 }}><Link href={`/plans/${plan.id}/`}>{plan.name}</Link></strong>
                      <span style={{ fontSize: 22, fontWeight: 800, color: "var(--accent)" }}>
                        {plan.billingCycle === "annual" && plan.annualPrice ? `RM${plan.annualPrice}/yr` : `${formatRM(effectivePrice(plan))}/mo`}
                      </span>
                      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                        <a href={plan.sourceUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                          Visit <ArrowUpRight size={13} aria-hidden="true" />
                        </a>
                        <button type="button" className="btn btn-secondary btn-sm" onClick={() => remove(plan.id)} aria-label={`Remove ${plan.name}`}>
                          <X size={13} aria-hidden="true" /> Remove
                        </button>
                      </div>
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const allSame = new Set(row.values).size <= 1;
              if (diffOnly && allSame) return null;
              return (
                <Fragment key={row.label}>
                  {row.section && (
                    <tr className="section-row">
                      <td colSpan={plans.length + 1}>{row.section}</td>
                    </tr>
                  )}
                  <tr className={!allSame ? "is-diff" : ""}>
                    <td className="row-label">{row.label}</td>
                    {row.values.map((val, idx) => (
                      <td key={`${row.label}-${plans[idx].id}`} className={row.bestIdx === idx ? "is-best" : ""}>
                        {val}
                      </td>
                    ))}
                  </tr>
                </Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
