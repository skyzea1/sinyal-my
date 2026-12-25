import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Logo } from "./logo";
import { catalog, getCatalogStats } from "@/lib/catalog";
import { githubUrl, siteDescription } from "@/lib/site";

export function SiteFooter() {
  const stats = getCatalogStats();
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo onDark />
            <p>{siteDescription}</p>
            <Link href="/plans/" className="btn btn-lime btn-sm">Compare plans <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
          <div className="footer-col">
            <h2>Explore</h2>
            <ul>
              <li><Link href="/plans/">All plans</Link></li>
              <li><Link href="/plans/?category=prepaid">Prepaid plans</Link></li>
              <li><Link href="/plans/?category=postpaid">Postpaid plans</Link></li>
              <li><Link href="/plans/?category=home5g">5G home broadband</Link></li>
              <li><Link href="/plans/?category=fibre">Fibre broadband</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h2>Understand</h2>
            <ul>
              <li><Link href="/providers/">Providers &amp; networks</Link></li>
              <li><Link href="/guides/">Guides</Link></li>
              <li><Link href="/methodology/">How we research</Link></li>
              <li><Link href="/about/">About Sinyal</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h2>Open &amp; accountable</h2>
            <ul>
              <li><a href={githubUrl} target="_blank" rel="noopener noreferrer">Source on GitHub <ArrowUpRight size={12} aria-hidden="true" style={{ display: "inline", verticalAlign: "-1px" }} /></a></li>
              <li><a href={`${githubUrl}/issues/new/choose`} target="_blank" rel="noopener noreferrer">Report a correction <ArrowUpRight size={12} aria-hidden="true" style={{ display: "inline", verticalAlign: "-1px" }} /></a></li>
              <li><a href={`${githubUrl}/actions`} target="_blank" rel="noopener noreferrer">Cloud build &amp; checks <ArrowUpRight size={12} aria-hidden="true" style={{ display: "inline", verticalAlign: "-1px" }} /></a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="footer-disclaimer">Sinyal is an independent comparison website. We are not affiliated with, endorsed by, or acting as an agent for any telecommunications provider. Prices, speeds, promotions and plan inclusions are compiled from publicly available provider information and may change without notice. Always confirm final pricing, coverage and terms with the provider before signing up. Brand names and colours are used for identification only and remain the property of their respective owners.</p>
          <div className="footer-legal">
            <span>© {year} Sinyal · {stats.plans} plans · {stats.providers} providers · Reviewed {catalog.meta.updateLabel}</span>
            <div className="footer-legal-links">
              <Link href="/methodology/">Methodology</Link>
              <Link href="/about/">About</Link>
              <a href={githubUrl} target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
