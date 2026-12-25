import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, CalendarDays, Clock, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { GuideGlyph, guideStyle } from "@/components/guide-card";
import { ProviderMark } from "@/components/provider-mark";
import { effectivePrice, getPlanById, getProvider } from "@/lib/catalog";
import { formatDate, formatRM } from "@/lib/format";
import { allGuides, getGuideBySlug, headingId } from "@/lib/guides";
import { siteUrl } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return allGuides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return { title: "Guide not found" };
  const url = `${siteUrl}/guides/${guide.slug}/`;
  return {
    title: guide.title,
    description: guide.excerpt,
    alternates: { canonical: url },
    openGraph: { title: `${guide.title} | Sinyal`, description: guide.excerpt, url, type: "article" },
    twitter: { card: "summary", title: `${guide.title} | Sinyal`, description: guide.excerpt },
  };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();
  const relatedPlans = guide.relatedPlanIds.map((id) => getPlanById(id)).filter((plan): plan is NonNullable<typeof plan> => Boolean(plan));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.excerpt,
    datePublished: guide.updated,
    dateModified: guide.updated,
    inLanguage: "en-MY",
    author: { "@type": "Organization", name: "Sinyal" },
    publisher: { "@type": "Organization", name: "Sinyal", url: siteUrl },
    mainEntityOfPage: `${siteUrl}/guides/${guide.slug}/`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="article-page">
        <div className="container">
          <Breadcrumbs items={[{ label: "Guides", href: "/guides/" }, { label: guide.category }]} />
          <header className="article-hero">
            <div className="article-hero-art" style={guideStyle(guide)} aria-hidden="true">
              <span className="guide-art-icon"><GuideGlyph icon={guide.icon} size={40} /></span>
              <span className="guide-art-word">{guide.word}</span>
            </div>
            <div className="article-hero-copy">
              <div className="guide-meta"><span>{guide.category}</span><span className="dot" aria-hidden="true" /><span>{guide.readTime}</span></div>
              <h1>{guide.title}</h1>
              <p className="excerpt">{guide.excerpt}</p>
              <div className="article-meta">
                <span><CalendarDays size={14} aria-hidden="true" /> Updated {formatDate(guide.updated)}</span>
                <span><Clock size={14} aria-hidden="true" /> {guide.readTime}</span>
                <span><ShieldCheck size={14} aria-hidden="true" /> Independent editorial</span>
              </div>
            </div>
          </header>

          <div className="article-layout">
            <article className="article-body">
              {guide.sections.map((section) => {
                const id = headingId(section.heading);
                return (
                  <section key={section.heading} aria-labelledby={id}>
                    <h2 id={id}>{section.heading}</h2>
                    {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    {section.bullets && <ul>{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul>}
                    {section.steps && <ol>{section.steps.map((item) => <li key={item}>{item}</li>)}</ol>}
                    {section.callout && (
                      <div className={`article-callout tone-${section.callout.tone ?? guide.tone}`}>
                        <strong>{section.callout.title}</strong>
                        <p>{section.callout.text}</p>
                      </div>
                    )}
                  </section>
                );
              })}
            </article>
            <aside className="article-toc" aria-label="On this page">
              <h2>In this guide</h2>
              <ol>
                {guide.sections.map((section) => (
                  <li key={section.heading}><a href={`#${headingId(section.heading)}`}>{section.heading}</a></li>
                ))}
              </ol>
              <div className="toc-cta">
                <p>Ready to put it into practice?</p>
                <Link href="/plans/" className="btn btn-primary btn-sm btn-block">Compare plans <ArrowRight size={15} aria-hidden="true" /></Link>
              </div>
            </aside>
          </div>

          {relatedPlans.length > 0 && (
            <section className="article-related" aria-labelledby="guide-related-title">
              <span className="eyebrow">Plans to consider</span>
              <h2 id="guide-related-title">Put the advice to work.</h2>
              <div className="related-plan-links">
                {relatedPlans.map((plan) => {
                  const provider = getProvider(plan.providerId);
                  return (
                    <Link key={plan.id} href={`/plans/${plan.id}/`} className="related-plan-link">
                      <span className="provider">{provider && <ProviderMark provider={provider} size="xs" />} {provider?.name}</span>
                      <strong>{plan.name}</strong>
                      <span className="price">{formatRM(effectivePrice(plan))}/month <ArrowUpRight size={12} aria-hidden="true" style={{ display: "inline", verticalAlign: "-1px" }} /></span>
                    </Link>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
