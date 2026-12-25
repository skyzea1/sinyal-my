import type { Metadata } from "next";
import { Suspense } from "react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CompareClient } from "@/components/compare-client";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Compare plans side by side",
  description: "Put up to three Malaysian mobile, 5G home or fibre plans side by side and compare prices, data, contract, hotspot and extras.",
  alternates: { canonical: `${siteUrl}/compare/` },
  robots: { index: false, follow: true },
};

export default function ComparePage() {
  return (
    <>
      <section className="page-hero compare-page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: "Compare" }]} />
          <span className="eyebrow">Your shortlist</span>
          <h1>Side by side. <span className="serif-accent">No guesswork.</span></h1>
          <p className="lede">A clear, like-for-like view of up to three plans. See what you gain, what you give up and which detail is still unconfirmed before you sign up.</p>
        </div>
      </section>
      <Suspense fallback={<div className="container" style={{ padding: "56px 0" }}><p className="results-count">Loading comparison…</p></div>}>
        <CompareClient />
      </Suspense>
    </>
  );
}

export const dynamic = "force-static";
