import Link from "next/link";
import { Logo } from "./logo";
import { getCatalogStats } from "@/lib/catalog";
import { githubUrl, lastReviewed } from "@/lib/site";

export function SiteFooter() {
  const stats = getCatalogStats();
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo />
          <p className="footer-desc">
            Independent comparison of {stats.plans} Malaysian mobile, 5G home, fibre and Starlink satellite plans across {stats.activeProviders} active providers. Every plan links back to its source.
          </p>
          <div className="footer-badges">
            <span>Updated {lastReviewed}</span>
            <span>100% Independent</span>
          </div>
        </div>

        <div className="footer-col">
          <h3>Plans</h3>
          <ul>
            <li><Link href="/plans/">Compare all plans</Link></li>
            <li><Link href="/plans/?category=prepaid">Prepaid SIM plans</Link></li>
            <li><Link href="/plans/?category=postpaid">Postpaid plans</Link></li>
            <li><Link href="/plans/?category=home5g">5G Home & Starlink</Link></li>
            <li><Link href="/plans/?category=fibre">Fibre broadband</Link></li>
            <li><Link href="/plans/?duration=annual">365-Day backup SIMs</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Networks & Guides</h3>
          <ul>
            <li><Link href="/providers/">Providers & Closed Telcos</Link></li>
            <li><Link href="/guides/umobile-ultra5g-vs-dnb/">ULTRA5G vs DNB 5G</Link></li>
            <li><Link href="/guides/how-to-port-out-switch-telco-malaysia/">How to Port Out (MNP)</Link></li>
            <li><Link href="/guides/fibre-vs-5g-home-internet-malaysia/">Fibre vs 5G Home</Link></li>
            <li><Link href="/guides/">All editorial guides</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Transparency</h3>
          <ul>
            <li><Link href="/methodology/">Research methodology</Link></li>
            <li><Link href="/about/">About Sinyal</Link></li>
            <li><a href={githubUrl} target="_blank" rel="noopener noreferrer">Open-source repository</a></li>
            <li><a href={`${githubUrl}/issues/new/choose`} target="_blank" rel="noopener noreferrer">Report a price correction</a></li>
            <li><a href={`${githubUrl}/blob/main/ROADMAP.md`} target="_blank" rel="noopener noreferrer">Product roadmap</a></li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>
          Sinyal is an independent comparison project and is not affiliated with any telecommunications operator. Brand marks and trademarks belong to their respective owners. Prices, promos and terms change — always confirm final rates (including 6% SST where applicable) with the provider.
        </p>
        <div className="footer-legal">
          <span>© 2026 Sinyal Malaysia · {stats.plans} plans · {stats.providers} provider profiles · Reviewed {lastReviewed}</span>
        </div>
      </div>
    </footer>
  );
}
