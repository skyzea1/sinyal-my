"use client";

import { useState } from "react";
import type { Plan } from "@/lib/types";
import { computePlanCost, formatRM } from "@/lib/format";

export function PlanCostCalculator({ plan }: { plan: Plan }) {
  const defaultMonths = plan.billingCycle === "annual" ? 12 : (plan.contractMonths && plan.contractMonths > 0 ? plan.contractMonths : 12);
  const [months, setMonths] = useState<number>(defaultMonths);
  const [includeSst, setIncludeSst] = useState<boolean>(!plan.sstIncluded);
  const [lines, setLines] = useState<number>(plan.linesIncluded ?? 1);

  const isMobile = plan.category === "prepaid" || plan.category === "postpaid";
  const isAnnual = plan.billingCycle === "annual" && typeof plan.annualPrice === "number";
  const upfrontHardware = plan.networkId === "satellite" ? 1600 : 0;
  const lineMultiplier = isMobile && (plan.linesIncluded ?? 1) === 1 ? lines : 1;

  const cost = computePlanCost({
    price: plan.price * lineMultiplier,
    promoPrice: plan.promoPrice ? plan.promoPrice * lineMultiplier : null,
    promoMonths: plan.promoMonths ?? null,
    months,
    sstIncluded: plan.sstIncluded,
    includeSst,
    upfrontHardware,
  });

  const perLineMonthly = cost.effectiveMonthly / Math.max(1, (plan.linesIncluded ?? 1) > 1 ? (plan.linesIncluded ?? 1) : lines);

  return (
    <div className="calc-card">
      <div className="calc-controls">
        <div className="calc-btn-group" role="group" aria-label="Calculation duration">
          {[12, 24, 36].map((m) => (
            <button
              key={m}
              type="button"
              className={`calc-pill${months === m ? " is-active" : ""}`}
              onClick={() => setMonths(m)}
            >
              {m} Months
            </button>
          ))}
        </div>

        <div className="calc-btn-group">
          {isMobile && (plan.linesIncluded ?? 1) === 1 && (
            <label className="filter-pill-select">
              <span>Lines</span>
              <select aria-label="Number of lines" value={lines} onChange={(e) => setLines(Number(e.target.value))}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>{n} {n === 1 ? "line" : "lines"}</option>
                ))}
              </select>
            </label>
          )}
          {!plan.sstIncluded && (
            <button
              type="button"
              className={`calc-pill${includeSst ? " is-active" : ""}`}
              onClick={() => setIncludeSst((v) => !v)}
            >
              {includeSst ? "6% SST Included" : "Add 6% SST"}
            </button>
          )}
        </div>
      </div>

      <div className="calc-summary-grid">
        <div className="calc-kpi">
          <small>Estimated 1st Month</small>
          <strong>{formatRM(isAnnual ? (plan.annualPrice ?? cost.firstMonth) : cost.firstMonth, { decimals: true })}</strong>
        </div>
        <div className="calc-kpi is-highlight">
          <small>Effective Monthly Avg</small>
          <strong>{formatRM(cost.effectiveMonthly, { decimals: true })}/mo</strong>
        </div>
        <div className="calc-kpi">
          <small>Total Over {months} Months</small>
          <strong>{formatRM(cost.total, { decimals: true })}</strong>
        </div>
        <div className="calc-kpi">
          <small>{cost.savings > 0 ? "Promo Savings" : "Per Line / Unit"}</small>
          <strong>
            {cost.savings > 0
              ? formatRM(cost.savings, { decimals: true })
              : `${formatRM(perLineMonthly, { decimals: true })}/mo`}
          </strong>
        </div>
      </div>

      <div className="spec-table-card">
        <div className="spec-table-row">
          <span className="spec-table-key">Standard monthly rate</span>
          <span className="spec-table-val">{formatRM(cost.standardMonthly, { decimals: true })}/mo{includeSst && !plan.sstIncluded ? " (incl. 6% SST)" : plan.sstIncluded ? " (prepaid tax exempt/incl.)" : " (excl. 6% SST)"}</span>
        </div>
        {cost.discountedMonths > 0 && (
          <div className="spec-table-row">
            <span className="spec-table-key">Promotional period</span>
            <span className="spec-table-val">{formatRM(cost.promoMonthly, { decimals: true })}/mo for {cost.discountedMonths} months ({cost.standardMonths > 0 ? `then ${formatRM(cost.standardMonthly, { decimals: true })}/mo for ${cost.standardMonths} months` : "full period"})</span>
          </div>
        )}
        <div className="spec-table-row">
          <span className="spec-table-key">Upfront hardware / activation</span>
          <span className="spec-table-val">{upfrontHardware > 0 ? `${formatRM(upfrontHardware)} (Starlink Standard V4 Kit)` : (plan.installationFee ?? "RM0 standard (confirm SIM/deposit terms)")}</span>
        </div>
        <div className="spec-table-row">
          <span className="spec-table-key">Service Tax (6% SST)</span>
          <span className="spec-table-val">{plan.sstIncluded ? "Included / exempt on Malaysian prepaid" : includeSst ? "6% SST applied in totals above" : "Excluded (toggle above to estimate 6% SST)"}</span>
        </div>
      </div>
    </div>
  );
}
