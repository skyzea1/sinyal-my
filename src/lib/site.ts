const configuredBase = process.env.NEXT_PUBLIC_BASE_PATH ?? "/sinyal-my";
const normalizedBase = configuredBase.replace(/\/$/, "");

export const basePath = normalizedBase && !normalizedBase.startsWith("/") ? `/${normalizedBase}` : normalizedBase;
export const siteOrigin = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://skyzea1.github.io").replace(/\/$/, "");
export const siteUrl = `${siteOrigin}${basePath}`;
export const siteName = "Sinyal";
export const siteTagline = "Malaysian plans, made clear.";
export const siteDescription = "Compare Malaysian prepaid, postpaid, 5G home internet and fibre broadband plans side by side. Independent research, clear pricing and links to every source.";
export const githubUrl = "https://github.com/skyzea1/sinyal-my";
export const lastReviewed = "25 December 2026";

export function asset(path: string): string {
  return `${basePath}${path.startsWith("/") ? path : `/${path}`}`;
}

export function absoluteUrl(path = "/"): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${siteUrl}${clean === "/" ? "/" : clean}`;
}
