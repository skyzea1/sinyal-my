import type { Metadata } from "next";
import { Suspense } from "react";
import { CalendarCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PlanExplorer } from "@/components/plan-explorer";
import { catalog } from "@/lib/catalog";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Compare all mobile, 5G home & fibre plans",
  description: "Filter and compare Malaysian prepaid, postpaid, 5G home broadband and fibre plans by price, provider, contract and must-haves.",
  alternates: { canonical: `${siteUrl}/plans/` },
  openGraph: { title: "Compare all Malaysian plans | Sinyal", description: "Filter Malaysian mobile, 5G home and fibre plans by price, provider, contract and must-haves.", url: `${siteUrl}/plans/` },
};

export default function PlansPage() {
  return (
    <>
      <section className="page-hero explorer-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: "All plans" }]} />
          <div className="page-hero-row">
            <div>
              <span className="eyebrow">Plan explorer</span>
              <h1>Find your next plan. <span className="serif-accent">No guesswork.</span></h1>
              <p className="lede">Every mobile, 5G home and fibre plan we track, in one place. Filter by what matters to you, then put up to three options side by side.</p>
            </div>
            <span className="page-hero-note"><CalendarCheck size={14} aria-hidden="true" /> {catalog.plans.length} plans · reviewed {catalog.meta.updateLabel}</span>
          </div>
        </div>
      </section>
      <Suspense fallback={<div className="container" style={{ padding: "56px 0" }}><p className="results-count">Loading plans…</p></div>}>
        <PlanExplorer />
      </Suspense>
    </>
  );
}

export const dynamic = "force-static";
