"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PlanCard } from "./plan-card";
import { editorPicks } from "@/data/picks";
import { catalog, effectivePrice, getPlanById } from "@/lib/catalog";
import { CATEGORIES, CATEGORY_META, type Category, type Plan } from "@/lib/types";

type ShowcaseTab = "top" | Category;

const PICK_ORDER = editorPicks.map((pick) => pick.planId);
const rank = new Map(PICK_ORDER.map((id, index) => [id, index]));
const TOP_IDS = Array.from(new Set([...PICK_ORDER, ...catalog.plans.filter((plan) => plan.featured).map((plan) => plan.id)]));
const FALLBACK_IDS = [...catalog.plans]
  .sort((a, b) => (rank.get(a.id) ?? 99) - (rank.get(b.id) ?? 99) || effectivePrice(a) - effectivePrice(b))
  .map((plan) => plan.id);
for (const id of FALLBACK_IDS) {
  if (TOP_IDS.length >= 8) break;
  if (!TOP_IDS.includes(id)) TOP_IDS.push(id);
}

const TABS: { key: ShowcaseTab; label: string }[] = [
  { key: "top", label: "Top Picks" },
  ...CATEGORIES.map((category) => ({ key: category, label: CATEGORY_META[category].label })),
];

function plansFor(tab: ShowcaseTab): Plan[] {
  if (tab === "top") return TOP_IDS.map((id) => getPlanById(id)).filter((plan): plan is Plan => Boolean(plan)).slice(0, 8);
  return catalog.plans
    .filter((plan) => plan.category === tab)
    .sort((a, b) => (rank.get(a.id) ?? 99) - (rank.get(b.id) ?? 99) || Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || effectivePrice(a) - effectivePrice(b))
    .slice(0, 8);
}

export function HomePlanShowcase() {
  const [tab, setTab] = useState<ShowcaseTab>("top");
  const plans = useMemo(() => plansFor(tab), [tab]);
  const href = tab === "top" ? "/plans/" : `/plans/?category=${tab}`;

  return (
    <div className="home-showcase">
      <div className="category-tabs showcase-tabs" role="group" aria-label="Plan category">
        {TABS.map((item) => (
          <button
            key={item.key}
            type="button"
            className={`category-tab ${tab === item.key ? "is-active" : ""}`.trim()}
            aria-pressed={tab === item.key}
            onClick={() => setTab(item.key)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="plan-grid showcase-grid">
        {plans.map((plan) => <PlanCard key={plan.id} plan={plan} />)}
      </div>
      <div className="center-cta">
        <Link href={href} className="btn btn-blue btn-lg">Compare All Plans <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </div>
  );
}
