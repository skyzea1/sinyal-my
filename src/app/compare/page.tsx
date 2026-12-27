import type { Metadata } from "next";
import { Suspense } from "react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CompareClient } from "@/components/compare-client";

export const metadata: Metadata = {
  title: "Compare Plans Side by Side",
  description: "Compare up to four Malaysian mobile, 5G home, fibre and Starlink plans side by side with difference highlighting and shareable links.",
};

export default function ComparePage() {
  return (
    <>
      <div className="container" style={{ paddingTop: 22 }}>
        <Breadcrumbs items={[{ label: "Compare" }]} />
      </div>
      <Suspense fallback={<div className="container compare-page">Loading comparison…</div>}>
        <CompareClient />
      </Suspense>
    </>
  );
}
