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
  lime: { bg: "linear-gradient(135deg, #0057b8 0%, #0070d5 48%, #38bdf8 100%)", ink: "#ffffff" },
  sky: { bg: "linear-gradient(135deg, #1e3a8a 0%, #2563eb 50%, #38bdf8 100%)", ink: "#ffffff" },
  coral: { bg: "linear-gradient(135deg, #881337 0%, #e11d48 50%, #fb923c 100%)", ink: "#ffffff" },
  violet: { bg: "linear-gradient(135deg, #3b0764 0%, #7c3aed 52%, #d946ef 100%)", ink: "#ffffff" },
  mint: { bg: "linear-gradient(135deg, #064e3b 0%, #0d9488 52%, #0ea5e9 100%)", ink: "#ffffff" },
  amber: { bg: "linear-gradient(135deg, #78350f 0%, #ea580c 52%, #f59e0b 100%)", ink: "#ffffff" },
};

export function headingId(text: string): string {
  return text.toLowerCase().normalize("NFKD").replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-");
}

export function getGuideBySlug(slug: string): Guide | undefined {
  return allGuides.find((guide) => guide.slug === slug);
}
