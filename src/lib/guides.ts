import { guides } from "@/data/guides";

export type GuideTone = "lime" | "sky" | "coral" | "violet" | "mint" | "amber";
export type GuideIconName = "compass" | "signal" | "home" | "receipt" | "book" | "users";

export interface GuideCallout {
  title: string;
  text: string;
  tone?: GuideTone;
}

export interface GuideSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  steps?: string[];
  callout?: GuideCallout;
}

export interface Guide {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  tone: GuideTone;
  icon: GuideIconName;
  word: string;
  updated: string;
  featured?: boolean;
  relatedPlanIds: string[];
  sections: GuideSection[];
}

export const allGuides = guides as Guide[];

export const GUIDE_TONES: Record<GuideTone, { bg: string; ink: string }> = {
  lime: { bg: "#e5f3c1", ink: "#2f4810" },
  sky: { bg: "#d5ecff", ink: "#173f5b" },
  coral: { bg: "#ffe0d4", ink: "#6c2e1a" },
  violet: { bg: "#e8e2ff", ink: "#3a2c94" },
  mint: { bg: "#d6f2e7", ink: "#124b3d" },
  amber: { bg: "#ffedc7", ink: "#644407" },
};

export function headingId(text: string): string {
  return text.toLowerCase().normalize("NFKD").replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-");
}

export function getGuideBySlug(slug: string): Guide | undefined {
  return allGuides.find((guide) => guide.slug === slug);
}
