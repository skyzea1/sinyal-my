import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CircleDollarSign, Info, Network, ShieldCheck, Sparkles } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { getCatalogStats } from "@/lib/catalog";
import { githubUrl, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Sinyal — independent Malaysian plan comparison",
  description: "Why Sinyal exists, how we stay independent, and how we turn scattered Malaysian mobile and broadband plan pages into a clear comparison.",
  alternates: { canonical: `${siteUrl}/about/` },
  openGraph: { title: "About Sinyal", description: "Independent Malaysian mobile and broadband plan comparison.", url: `${siteUrl}/about/` },
};

const PRINCIPLES = [
  { title: "Price with context", text: "We show the promotional price next to the standard price, so a low first-year headline never hides what you may pay later.", icon: CircleDollarSign },
  { title: "Network, not just logo", text: "Every mobile plan names the host network behind the brand. It is one of the most useful things to know in Malaysia’s MVNO market, and it is usually buried.", icon: Network },
  { title: "Show the gaps", text: "If a provider page did not confirm a detail, we say so. A labelled gap is more useful than a confident guess — and easier to correct.", icon: Info },
  { title: "Independent by design", text: "No provider pays to appear here or to be named an editor’s pick. Our source code and data live in the open, so the work can be checked.", icon: ShieldCheck },
];

export default function AboutPage() {
  const stats = getCatalogStats();
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: "About" }]} />
          <span className="eyebrow">About Sinyal</span>
          <h1>Telco shopping should feel <span className="serif-accent">less like a maze.</span></h1>
          <p className="lede">Sinyal is an independent comparison site for Malaysian mobile, 5G home internet and fibre broadband. We turn scattered plan pages into one clear, like-for-like view.</p>
        </div>
      </section>
      <div className="container">
        <div className="about-grid">
          <article className="about-story">
            <span className="eyebrow">Why we built it</span>
            <h2 style={{ marginTop: 12 }}>Good plans are everywhere. Good comparisons are not.</h2>
            <p>Malaysian broadband is genuinely good value — but comparing it is unnecessarily hard. A plan name may hide a speed cap, a promotional price may last only a few months, and the brand on the SIM may not own the network it rides on.</p>
            <p>We started Sinyal to put the useful facts in one place and show our working. Every plan is normalised into the same fields — monthly price, data, hotspot, calls, roaming, contract and host network — so a prepaid SIM, a 5G home router and a fibre line can each be judged on what they actually offer.</p>
            <p>Every listing links back to its source. Where a detail is unclear, we label it instead of filling the gap with a guess. Where a provider has a profile but we have not yet catalogued a reliable plan lineup, we say that too.</p>
            <p>Sinyal is free to use and independent. We do not accept payment for placement or rankings. If affiliate links are introduced in future, they will never change the price you see or the order of results, and they will be disclosed clearly on the page.</p>
            <div className="about-stats" aria-label="Catalog at a glance">
              <div className="about-stat"><strong>{stats.plans}</strong><span>plans in the catalog</span></div>
              <div className="about-stat"><strong>{stats.providers}</strong><span>provider profiles</span></div>
              <div className="about-stat"><strong>{stats.categories}</strong><span>connection categories</span></div>
              <div className="about-stat"><strong>{stats.sources}</strong><span>source links cited</span></div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 25 }}>
              <Link href="/methodology/" className="btn btn-primary">Read our methodology <ArrowRight size={16} aria-hidden="true" /></Link>
              <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">View the source on GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
            </div>
          </article>
          <div className="principle-stack" aria-label="What Sinyal stands for">
            {PRINCIPLES.map((item) => {
              const Icon = item.icon;
              return (
                <article className="principle-card" key={item.title}>
                  <span className="principle-icon"><Icon size={19} strokeWidth={1.9} aria-hidden="true" /></span>
                  <div><h3>{item.title}</h3><p>{item.text}</p></div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
      <section className="cta-section">
        <div className="container">
          <div className="cta-band">
            <div className="cta-copy">
              <span className="eyebrow no-rule">Spotted something that has changed?</span>
              <h2>Help us keep it <span className="serif-accent">accurate.</span></h2>
              <p>Telco prices move quickly. If a plan on Sinyal looks out of date, send us the official link and we will review it. Corrections are public and welcome.</p>
            </div>
            <div className="cta-actions">
              <a href={`${githubUrl}/issues/new/choose`} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg">Report a correction <ArrowUpRight size={17} aria-hidden="true" /></a>
              <Link href="/plans/" className="btn btn-outline btn-lg">Browse plans <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export const dynamic = "force-static";
