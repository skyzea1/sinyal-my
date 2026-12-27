import Link from "next/link";
import { ArrowRight, BookOpen, Compass, Home, Receipt, Signal, Users } from "lucide-react";
import type { Guide } from "@/lib/guides";

const ICONS = { compass: Compass, signal: Signal, home: Home, receipt: Receipt, book: BookOpen, users: Users };

export function GuideCard({ guide }: { guide: Guide }) {
  const Icon = ICONS[guide.icon] ?? BookOpen;
  return (
    <Link href={`/guides/${guide.slug}/`} className="guide-card">
      <div className={`guide-card-art guide-tone-${guide.tone}`}>
        <Icon size={24} aria-hidden="true" />
        <span className="guide-art-word">{guide.word}</span>
      </div>
      <div className="guide-card-body">
        <span className="guide-card-meta">{guide.category} · {guide.readTime}</span>
        <h3>{guide.title}</h3>
        <p>{guide.excerpt}</p>
        <span className="guide-card-link">Read guide <ArrowRight size={14} aria-hidden="true" /></span>
      </div>
    </Link>
  );
}
