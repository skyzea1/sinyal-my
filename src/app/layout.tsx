import type { Metadata, Viewport } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/fraunces";
import "./globals.css";
import "./inner.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CompareProvider } from "@/components/compare-provider";
import { CompareBar } from "@/components/compare-bar";
import { asset, siteDescription, siteName, siteOrigin, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: { default: "Sinyal — Compare Malaysian mobile, 5G home & fibre plans", template: "%s | Sinyal" },
  description: siteDescription,
  applicationName: siteName,
  keywords: ["Malaysia mobile plans", "prepaid plans Malaysia", "postpaid Malaysia", "5G home broadband", "Malaysia fibre broadband", "U Mobile", "DNB", "Maxis", "CelcomDigi", "Unifi", "Yes 5G"],
  authors: [{ name: "Sinyal" }],
  creator: "Sinyal",
  publisher: "Sinyal",
  icons: {
    icon: [{ url: asset("/favicon.svg"), type: "image/svg+xml" }],
    shortcut: asset("/favicon.svg"),
  },
  openGraph: {
    type: "website",
    locale: "en_MY",
    siteName: siteName,
    title: "Sinyal — Malaysian plans, made clear.",
    description: siteDescription,
    url: `${siteUrl}/`,
    images: [{ url: asset("/og.png"), width: 1200, height: 630, alt: "Sinyal — compare Malaysian mobile, 5G home and fibre broadband plans" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sinyal — Malaysian plans, made clear.",
    description: siteDescription,
    images: [asset("/og.png")],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b1b2a",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-MY">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <CompareProvider>
          <SiteHeader />
          <main id="main-content" tabIndex={-1}>{children}</main>
          <SiteFooter />
          <CompareBar />
        </CompareProvider>
      </body>
    </html>
  );
}
