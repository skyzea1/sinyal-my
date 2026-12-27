"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Plan } from "@/lib/types";
import { PlanCard } from "./plan-card";

export interface ShowcaseTab {
  id: string;
  label: string;
  href: string;
  plans: Plan[];
}

export function HomePlanShowcase({ tabs }: { tabs: ShowcaseTab[] }) {
  const [activeId, setActiveId] = useState(tabs[0]?.id ?? "top");
  const current = tabs.find((tab) => tab.id === activeId) ?? tabs[0];

  return (
    <section className="section-block home-showcase">
      <div className="container">
        <div className="section-header-center">
          <h2 className="section-title">Compare Plans by Category</h2>
          <p className="section-sub">
            Real verified Malaysian plans across ULTRA5G, DNB 5G, FTTH Fibre & Starlink — click any card to calculate total contract & SST cost.
          </p>
        </div>

        <div className="category-tabs" role="tablist" aria-label="Plan categories">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={tab.id === current.id}
              className={`category-tab${tab.id === current.id ? " is-active" : ""}`}
              onClick={() => setActiveId(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="plan-grid">
          {current.plans.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: 26 }}>
          <Link href={current.href} className="btn btn-secondary">
            Compare All Plans <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
