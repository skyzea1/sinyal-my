import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { getCatalogStats } from "@/lib/catalog";
import { lastReviewed } from "@/lib/site";

export const metadata: Metadata = {
  title: "Methodology & Data Verification",
  description: "How Sinyal researches, verifies, normalises and updates Malaysian mobile, 5G home, fibre and Starlink broadband plans.",
};

export default function MethodologyPage() {
  const stats = getCatalogStats();
  return (
    <div className="explorer-page">
      <div className="container">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Methodology" }]} />
        <article className="guide-article">
          <span className="meta-pill is-top-pick">Last full review: {lastReviewed}</span>
          <h1 className="detail-h1" style={{ marginTop: 12 }}>How We Research &amp; Normalise Plans</h1>
          <p>Every one of our {stats.plans} plans across {stats.providers} provider profiles is checked against official provider pages, T&amp;Cs, FAQs and verified Malaysian telco coverage — never copied blindly from third-party blogs.</p>
          <h2>Pricing, Promos &amp; 6% SST</h2>
          <ul>
            <li>We always store both the <strong>standard monthly price</strong> and any <strong>promotional rate</strong> along with promo duration (e.g., 6, 9, 12 or 24 months) so our Plan Detail cost calculator computes the real effective monthly average.</li>
            <li>Malaysian prepaid passes are marked tax-inclusive/exempt; postpaid, 5G home and fibre plans are flagged as excluding 6% SST with a live <strong>Include 6% SST</strong> toggle in both the Explorer and Cost Calculator.</li>
            <li>365-day annual validity passes show both their upfront annual price (e.g., RM30/yr) and monthly equivalent (RM2.50/mo).</li>
          </ul>
          <h2>5G SA vs NSA &amp; Router Policies</h2>
          <ul>
            <li>We distinguish native <strong>5G Standalone (5G SA)</strong> on U Mobile ULTRA5G, <strong>5G-Advanced (DNB 200 MHz)</strong>, and <strong>5G NSA</strong> MVNO provisioning.</li>
            <li>Standard mobile SIMs that prohibit 5G router/MiFi usage (such as U Mobile’s standard mobile plans) are clearly distinguished from router-friendly SIMs (Eastel) and dedicated 5G Home plans.</li>
          </ul>
          <h2>Closed &amp; Dormant Brand Handling</h2>
          <p>Closed brands (Yoodo, Altel consumer prepaid, webe, FRiENDi, Tron) are tracked in a dedicated Closed Telcos Registry on the Providers page. Dormant MVNOs with unrefreshed 2016–2021 legacy tariff pages (Mcalls, speakOUT) are excluded from live plan rankings so consumers never see obsolete rates.</p>
        </article>
      </div>
    </div>
  );
}
