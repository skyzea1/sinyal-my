import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { getCatalogStats } from "@/lib/catalog";
import { githubUrl, lastReviewed } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Sinyal",
  description: "Independent Malaysian telco, 5G home, fibre and satellite broadband comparison — built in the open with verified source links.",
};

export default function AboutPage() {
  const stats = getCatalogStats();
  return (
    <div className="explorer-page">
      <div className="container">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />
        <article className="guide-article">
          <span className="meta-pill is-top-pick">Independent by design</span>
          <h1 className="detail-h1" style={{ marginTop: 12 }}>Telco shopping in Malaysia shouldn’t feel like a maze.</h1>
          <p>Sinyal turns scattered Malaysian telco, MVNO, 5G home, fibre and Starlink pages into one clean, like-for-like comparison. Inspired by bestphoneplans.net and tailored specifically for Malaysia’s dual-5G market (U Mobile ULTRA5G vs DNB 5G-Advanced).</p>
          <h2>What makes Sinyal different</h2>
          <ul>
            <li><strong>Zero paid rankings:</strong> No provider pays to appear or win a Top Pick badge.</li>
            <li><strong>Real fine print upfront:</strong> Promo expiry months, 6% SST impact, 5G SA vs NSA mode, router/MiFi bans, FUP throttling and symmetrical vs asymmetrical fibre upload speeds.</li>
            <li><strong>Closed telco transparency:</strong> Discontinued brands like Yoodo and Altel consumer prepaid — and dormant brands like Mcalls and speakOUT — are clearly tracked so you never waste time on dead tariffs.</li>
            <li><strong>Open source &amp; verifiable:</strong> Every plan links directly to its official source page, and our dataset lives openly on <a href={githubUrl} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)", textDecoration: "underline" }}>GitHub</a>.</li>
          </ul>
          <div className="about-stats-grid" style={{ marginTop: 24, maxWidth: 520 }}>
            <div className="stat-box"><strong>{stats.plans}</strong><span>Verified plans</span></div>
            <div className="stat-box"><strong>{stats.activeProviders}</strong><span>Active providers</span></div>
            <div className="stat-box"><strong>{stats.closedProviders}</strong><span>Closed brands tracked</span></div>
            <div className="stat-box"><strong>{lastReviewed}</strong><span>Last full review</span></div>
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 24, flexWrap: "wrap" }}>
            <Link href="/plans/" className="btn btn-primary">Compare All Plans</Link>
            <Link href="/methodology/" className="btn btn-secondary">Read Methodology</Link>
          </div>
        </article>
      </div>
    </div>
  );
}
