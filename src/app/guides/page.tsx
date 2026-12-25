import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { GuideCard } from "@/components/guide-card";
import { allGuides } from "@/lib/guides";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Guides — mobile, 5G and broadband in plain English",
  description: "Independent guides to choosing a Malaysian mobile plan, understanding U Mobile ULTRA5G vs DNB, comparing fibre and 5G home internet, and decoding telco jargon.",
  alternates: { canonical: `${siteUrl}/guides/` },
  openGraph: { title: "Guides — telco, translated | Sinyal", description: "Clear explanations of Malaysian mobile and broadband plans, networks and fine print.", url: `${siteUrl}/guides/` },
};

export default function GuidesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: "Guides" }]} />
          <span className="eyebrow">Guides &amp; explainers</span>
          <h1>Telco, <span className="serif-accent">translated.</span></h1>
          <p className="lede">Five practical guides to help you read a Malaysian plan page like someone who knows where the catches hide. No jargon, no sales pitch.</p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 36 }} aria-label="All guides">
        <div className="container">
          <div className="guides-page-grid">
            {allGuides.map((guide) => <GuideCard key={guide.slug} guide={guide} feature={Boolean(guide.featured)} />)}
          </div>
        </div>
      </section>
    </>
  );
}

export const dynamic = "force-static";
