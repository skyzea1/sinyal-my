import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { catalog, getCatalogStats } from "@/lib/catalog";
import { formatDate } from "@/lib/format";
import { githubUrl, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Methodology — how Sinyal researches and compares plans",
  description: "Our source hierarchy, normalisation rules, price treatment, network mapping, editorial picks and confidence labels explained.",
  alternates: { canonical: `${siteUrl}/methodology/` },
  openGraph: { title: "How Sinyal researches plans", description: "Sources, normalisation, confidence labels and editorial independence.", url: `${siteUrl}/methodology/` },
};

const SECTIONS = [
  { id: "scope", title: "1. What we cover" },
  { id: "sources", title: "2. Where the data comes from" },
  { id: "normalising", title: "3. How plans are normalised" },
  { id: "prices", title: "4. How we treat prices and promos" },
  { id: "networks", title: "5. Networks and fibre" },
  { id: "picks", title: "6. How editors’ picks work" },
  { id: "confidence", title: "7. Confidence labels" },
  { id: "corrections", title: "8. Corrections and updates" },
];

export default function MethodologyPage() {
  const stats = getCatalogStats();
  const reviewed = formatDate(catalog.meta.lastReviewed);
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: "Methodology" }]} />
          <span className="eyebrow">Methodology</span>
          <h1>How we research, <span className="serif-accent">normalise</span> and rank plans.</h1>
          <p className="lede">Trust should be checkable. This page explains where our data comes from, what our labels mean and what we do when a detail is unclear. Last reviewed {reviewed}.</p>
          <p className="page-hero-note" style={{ marginTop: 18 }}>{stats.plans} plans · {stats.providers} provider profiles · {stats.sources} source links</p>
        </div>
      </section>
      <div className="container">
        <div className="method-layout">
          <nav className="method-nav" aria-label="On this page">
            <h2>On this page</h2>
            {SECTIONS.map((section) => <a key={section.id} href={`#${section.id}`}>{section.title}</a>)}
          </nav>
          <div className="method-content">
            <section className="method-block" id="scope">
              <h2>1. What we cover</h2>
              <p>Sinyal compares consumer mobile and home internet plans sold in Malaysia across four categories: prepaid mobile, postpaid mobile, dedicated 5G home broadband and fibre broadband. Our provider directory also profiles brands whose plans are not yet fully catalogued, so you can see how they fit into the market without us guessing at prices.</p>
              <p>We focus on the main monthly plans rather than every short-term pass, device instalment or business bundle. Where a provider sells a regional variant or a plan with several price points, we list separate entries only when the terms are materially different. This is a curated comparison, not a complete mirror of every provider’s checkout page.</p>
            </section>
            <section className="method-block" id="sources">
              <h2>2. Where the data comes from</h2>
              <p>This first edition began with a user-supplied Google Search export dated December 2026. We treated it as a lead list, not as ground truth: it pointed us to brands, plan names and official provider pages, and our researchers checked those pages directly. Where an official page could not be accessed or a detail remained contradictory, we labelled the listing accordingly.</p>
              <p>Our source hierarchy is:</p>
              <ul>
                <li><strong>Official provider plan pages and terms</strong> for prices, quotas, contract length and inclusions.</li>
                <li><strong>Official provider announcements or support pages</strong> for network arrangements and product changes.</li>
                <li><strong>The supplied research export</strong> as a secondary lead when official pages are ambiguous or inaccessible.</li>
              </ul>
              <p>Every plan links to the page it was compiled from. Provider profiles list their official links in the sidebar. We do not invent a price to fill an empty cell, and we do not present a sponsored placement as an independent finding.</p>
            </section>
            <section className="method-block" id="normalising">
              <h2>3. How plans are normalised</h2>
              <p>Different providers describe similar things in different ways. We map each plan into the same fields so that filtering and comparison are meaningful.</p>
              <ul>
                <li><strong>Category:</strong> prepaid, postpaid, 5G home or fibre. A phone plan that happens to allow hotspot is not counted as home broadband.</li>
                <li><strong>Data:</strong> a numeric high-speed allowance in GB where one is stated, plus the provider’s own summary. We mark a plan as unlimited only when it has no fixed high-speed quota and the provider describes it as unlimited or uncapped. Some unlimited plans are still subject to a fair-usage policy that can slow speeds; we keep that wording in the plan’s data summary and notes. Fixed-quota plans with an FUP cap are not counted as unlimited.</li>
                <li><strong>Hotspot:</strong> recorded as shared from the main quota, a separate allowance, included home Wi-Fi, or not stated. For fibre, this field describes the home Wi-Fi or router arrangement.</li>
                <li><strong>Calls and roaming:</strong> recorded only when the source confirms them. ‘Not stated’ does not automatically mean ‘not included’.</li>
                <li><strong>Contract:</strong> 0 months for no lock-in, a positive number for a fixed term, or unknown when the source is silent. Router or device instalments are treated separately from the service term where the source allows.</li>
                <li><strong>Network:</strong> the host network family for mobile plans, or fibre for fixed broadband. For fibre plans, we separately record download and upload speeds.</li>
              </ul>
            </section>
            <section className="method-block" id="prices">
              <h2>4. How we treat prices and promos</h2>
              <p>All prices are in Malaysian ringgit (RM) per month unless explicitly labelled otherwise. When a provider lists a promotional monthly price, we store the standard price separately and display the promotion with the standard price struck through. Filters, category starting prices and comparison tables use the promotional price when one is listed, with a note; the standard price remains visible so you can judge what happens after the promotion.</p>
              <p>Unless a listing says otherwise, the price is the monthly amount advertised by the provider and may exclude applicable taxes, fees, add-ons, installation or hardware costs. Promotional periods, rebates and eligibility rules vary and can change without notice. Always confirm the final amount and terms with the provider.</p>
            </section>
            <section className="method-block" id="networks">
              <h2>5. Networks and fibre</h2>
              <p>For mobile plans, we record the host network family described in the provider information reviewed for this edition: U Mobile ULTRA5G or DNB 5G. MVNOs are mapped to the host network they use. Network sharing, ownership and 5G provisioning can change, and a 5G label does not guarantee standalone access or a particular speed; those details are recorded on individual plans only when the source confirms them.</p>
              <p>Fibre broadband is kept in its own category because it uses fixed physical infrastructure rather than the mobile 5G networks. Fibre availability and installation are address-specific. A national brand may not be serviceable at your building, and wholesale infrastructure can sit behind several retail brands.</p>
            </section>
            <section className="method-block" id="picks">
              <h2>6. How editors’ picks work</h2>
              <p>Editors’ picks are a small, hand-written shortlist for common needs such as low-cost prepaid data, heavy mobile use, flexible 5G home internet and fast fibre. They are chosen by our editorial team from the catalog using price, data allowance, contract flexibility, host network and genuinely useful extras. They are not a score of every plan, not a universal recommendation and not paid placement.</p>
              <p>‘Recommended’ sorting in the explorer puts editors’ picks first, then featured plans, then lower effective price. Other sort options are purely mechanical: price, data allowance or name. Always filter for your own needs and coverage.</p>
            </section>
            <section className="method-block" id="confidence">
              <h2>7. Confidence labels</h2>
              <ul>
                <li><strong>Verified against an official source:</strong> the key price and inclusion details were checked against the provider’s official plan page or official announcement.</li>
                <li><strong>Compiled from a research lead:</strong> the plan comes from the supplied research export or a secondary source and may not have been fully rechecked against the live provider page.</li>
                <li><strong>Needs review:</strong> the detail is uncertain or contradictory and should be confirmed before relying on it.</li>
              </ul>
              <p>A confidence label describes the strength of our evidence, not the quality of the plan. Where an official page blocks automated access or changes frequently, a lead-based listing can still be useful — it just needs a final check with the provider.</p>
            </section>
            <section className="method-block" id="corrections">
              <h2>8. Corrections and updates</h2>
              <p>We review the catalog on a regular cadence and run automated site checks on every change. A scheduled source-health workflow also visits the official links and flags pages that are unreachable so a human can review them. Automated checks can confirm that a page responds; they cannot confirm that a price is still correct, which is why every listing carries a review date and a source link.</p>
              <p>If something is wrong or out of date, please <a href={`${githubUrl}/issues/new/choose`} target="_blank" rel="noopener noreferrer">open a correction on GitHub <ArrowUpRight size={12} aria-hidden="true" style={{ display: "inline", verticalAlign: "-1px" }} /></a> with the official link. You can also inspect the <a href={githubUrl} target="_blank" rel="noopener noreferrer">source code and data <ArrowUpRight size={12} aria-hidden="true" style={{ display: "inline", verticalAlign: "-1px" }} /></a> or read more <Link href="/about/">about Sinyal</Link>.</p>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}

export const dynamic = "force-static";
