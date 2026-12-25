import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight, BookOpen, Compass, Home, RadioTower, Receipt } from "lucide-react";
import { GUIDE_TONES, type Guide, type GuideIconName } from "@/lib/guides";

const ICONS: Record<GuideIconName, typeof Compass> = {
  compass: Compass,
  signal: RadioTower,
  home: Home,
  receipt: Receipt,
  book: BookOpen,
  users: Compass,
};

export function guideStyle(guide: Guide): CSSProperties {
  const tone = GUIDE_TONES[guide.tone];
  return { "--art-bg": tone.bg, "--art-ink": tone.ink } as CSSProperties;
}

export function GuideGlyph({ icon, size = 34 }: { icon: GuideIconName; size?: number }) {
  const Icon = ICONS[icon] ?? Compass;
  return <Icon size={size} strokeWidth={1.8} aria-hidden="true" />;
}

export function GuideArt({ guide }: { guide: Guide }) {
  return (
    <div className="guide-art" style={guideStyle(guide)}>
      <span className="guide-art-icon"><GuideGlyph icon={guide.icon} size={34} /></span>
      <span className="guide-art-word">{guide.word}</span>
    </div>
  );
}

export function GuideCard({ guide, feature = false }: { guide: Guide; feature?: boolean }) {
  return (
    <Link href={`/guides/${guide.slug}/`} className={`guide-card ${feature ? "guides-feature" : ""}`.trim()}>
      <GuideArt guide={guide} />
      <div className="guide-card-body">
        <div className="guide-meta">
          <span>{guide.category}</span><span className="dot" aria-hidden="true" /><span>{guide.readTime}</span>
        </div>
        <h3>{guide.title}</h3>
        <p>{guide.excerpt}</p>
        <span className="guide-link">Read guide <ArrowRight size={16} aria-hidden="true" /></span>
      </div>
    </Link>
  );
}
