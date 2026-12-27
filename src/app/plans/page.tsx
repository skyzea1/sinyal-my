import type { Metadata } from "next";
import { Suspense } from "react";
import { PlanExplorer } from "@/components/plan-explorer";
import { editorPicks } from "@/data/picks";
import { getCatalogStats } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Compare All Malaysian Mobile, 5G Home & Fibre Plans",
  description: "Filter 173 Malaysian prepaid, postpaid, 5G home, fibre and Starlink satellite plans by 5G SA, router policy, upload speed, contract and SST.",
};

export default function PlansPage() {
  const stats = getCatalogStats();
  const recommendedOrder = editorPicks.map((p) => p.planId);
  return (
    <Suspense fallback={<div className="container" style={{ padding: "48px 20px" }}>Loading {stats.plans} plans…</div>}>
      <PlanExplorer recommendedOrder={recommendedOrder} />
    </Suspense>
  );
}
