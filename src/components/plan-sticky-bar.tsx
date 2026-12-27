"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Network, Plan, Provider } from "@/lib/types";
import { formatContract, formatRM } from "@/lib/format";
import { ProviderLogo } from "./provider-mark";

export function PlanStickyBar({ plan, provider, network, price }: { plan: Plan; provider?: Provider; network?: Network; price: number }) {
  const [visible, setVisible] = useState(false);
  const isAnnual = plan.billingCycle === "annual" && typeof plan.annualPrice === "number";

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 460);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="detail-sticky-bar" aria-label="Quick plan action bar">
      <div className="container detail-sticky-inner">
        <div className="detail-sticky-left">
          {provider && <ProviderLogo provider={provider} size="sm" />}
          <div style={{ minWidth: 0 }}>
            <strong style={{ display: "block", fontSize: 14, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{plan.name}</strong>
            <span style={{ fontSize: 12, color: "var(--text-muted)" }}>{network?.shortName} · {formatContract(plan.contractMonths)}</span>
          </div>
        </div>
        <div className="detail-sticky-right">
          <strong style={{ fontSize: 17 }}>{isAnnual ? `${formatRM(plan.annualPrice)}/yr` : `${formatRM(price)}/mo`}</strong>
          <a href={plan.sourceUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
            Visit {provider?.name ?? "Provider"} <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
