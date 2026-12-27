const configuredBase = process.env.NEXT_PUBLIC_BASE_PATH ?? "/sinyal-my";
const normalizedBase = configuredBase.replace(/\/$/, "");

export const basePath = normalizedBase && !normalizedBase.startsWith("/") ? `/${normalizedBase}` : normalizedBase;
export const siteOrigin = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://skyzea1.github.io").replace(/\/$/, "");
export const siteUrl = `${siteOrigin}${basePath}`;
export const siteName = "Sinyal";
export const siteTagline = "Compare Malaysian mobile, 5G home & fibre plans side by side.";
export const siteDescription = "Independent Malaysian telco comparison — 173 prepaid, postpaid, 5G home, fibre and Starlink satellite plans across 25 providers with 5G SA, router, SST and source verification.";
export const githubUrl = "https://github.com/skyzea1/sinyal-my";
export const lastReviewed = "27 December 2026";

export function asset(path: string): string {
  return `${basePath}${path.startsWith("/") ? path : `/${path}`}`;
}

export function absoluteUrl(path = "/"): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${siteUrl}${clean === "/" ? "/" : clean}`;
}
