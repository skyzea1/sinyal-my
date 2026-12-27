import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { GuideCard } from "@/components/guide-card";
import { allGuides } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Malaysian Telco, 5G, MNP Port-Out & Fibre Guides",
  description: "Practical plain-English Malaysian guides on switching telcos (MNP), U Mobile ULTRA5G vs DNB 5G, fibre vs 5G home broadband, and router contract math.",
};

export default function GuidesPage() {
  return (
    <div className="explorer-page">
      <div className="container">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Guides" }]} />
        <div className="explorer-header" style={{ textAlign: "left", marginBottom: 28 }}>
          <h1>Guides &amp; Port-Out Resources</h1>
          <p style={{ margin: 0 }}>Independent Malaysian telco explainers — updated for late December 2026.</p>
        </div>
        <div className="guides-grid">
          {allGuides.map((guide) => (
            <GuideCard key={guide.slug} guide={guide} />
          ))}
        </div>
      </div>
    </div>
  );
}
