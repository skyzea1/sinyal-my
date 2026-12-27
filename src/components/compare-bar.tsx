"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, X } from "lucide-react";
import { useCompare } from "./compare-provider";
import { MAX_COMPARE } from "@/lib/compare";
import { getPlanById, getProvider } from "@/lib/catalog";

export function CompareBar() {
  const { items, notice, remove, clear } = useCompare();
  const pathname = usePathname();
  const cleanPath = pathname.replace(/\/+$/, "") || "/";
  const onComparePage = cleanPath === "/compare";
  if (onComparePage) return null;

  return (
    <>
      {items.length > 0 && (
        <section className="compare-bar" aria-label="Plan comparison tray">
          <div className="compare-bar-label">
            <strong>Compare shortlist</strong>
            <span>{items.length} of {MAX_COMPARE} selected</span>
          </div>
          <div className="compare-bar-items">
            {items.map((id) => {
              const plan = getPlanById(id);
              if (!plan) return null;
              const provider = getProvider(plan.providerId);
              return (
                <span className="compare-chip" key={id}>
                  {provider && <span className="compare-chip-dot" style={{ background: provider.color }} aria-hidden="true" />}
                  <span className="compare-chip-name">{plan.name}</span>
                  <button type="button" onClick={() => remove(id)} aria-label={`Remove ${plan.name} from comparison`}>
                    <X size={12} aria-hidden="true" />
                  </button>
                </span>
              );
            })}
          </div>
          <div className="compare-bar-actions">
            <button type="button" className="compare-clear" onClick={clear}>Clear</button>
            <Link href={`/compare/?ids=${items.join(",")}`} className="btn btn-primary btn-sm">
              Compare {items.length === 1 ? "plan" : `${items.length} plans`} <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </section>
      )}
      {notice && (
        <div className="compare-toast" role="status" aria-live="polite">
          {notice}
        </div>
      )}
    </>
  );
}
