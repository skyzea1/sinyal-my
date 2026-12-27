import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PlanCard } from "@/components/plan-card";
import { getPlanById } from "@/lib/catalog";
import { allGuides, getGuideBySlug, headingId } from "@/lib/guides";
import { formatDate } from "@/lib/format";
import type { Plan } from "@/lib/types";

export function generateStaticParams() {
  return allGuides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return { title: "Guide not found" };
  return { title: guide.title, description: guide.excerpt };
}

export default async function GuideDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();
  const related = guide.relatedPlanIds.map((id) => getPlanById(id)).filter((p): p is Plan => Boolean(p));

  return (
    <div className="explorer-page">
      <div className="container">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Guides", href: "/guides/" }, { label: guide.category }]} />
        <article className="guide-article">
          <span className="meta-pill is-top-pick">{guide.category} · {guide.readTime}</span>
          <h1 className="detail-h1" style={{ marginTop: 12 }}>{guide.title}</h1>
          <p className="detail-summary">{guide.excerpt}</p>
          <p style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 28 }}>Updated {formatDate(guide.updated)} · Independent Editorial</p>

          {guide.sections.map((section) => (
            <section key={section.heading} id={headingId(section.heading)}>
              <h2>{section.heading}</h2>
              {section.paragraphs?.map((p) => <p key={p}>{p}</p>)}
              {section.bullets && (
                <ul>{section.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
              )}
              {section.steps && (
                <ol>{section.steps.map((s) => <li key={s}>{s}</li>)}</ol>
              )}
              {section.callout && (
                <div className="guide-callout">
                  <strong>{section.callout.title}</strong>
                  <p>{section.callout.text}</p>
                </div>
              )}
            </section>
          ))}
        </article>

        {related.length > 0 && (
          <section style={{ marginTop: 48 }}>
            <h2 className="section-title">Plans Mentioned in This Guide</h2>
            <div className="plan-grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))" }}>
              {related.map((plan) => <PlanCard key={plan.id} plan={plan} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
