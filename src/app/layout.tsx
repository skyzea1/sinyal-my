import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "./globals.css";
import "./inner.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CompareProvider } from "@/components/compare-provider";
import { CompareBar } from "@/components/compare-bar";
import { asset, siteDescription, siteName, siteOrigin, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: { default: "Sinyal — Compare Malaysian Phone, 5G Home & Fibre Plans", template: "%s | Sinyal" },
  description: siteDescription,
  applicationName: siteName,
  keywords: ["Malaysia mobile plans", "prepaid plans Malaysia", "postpaid Malaysia", "5G home broadband", "Malaysia fibre broadband", "CelcomDigi Spark", "Astro Fibre", "Allo Fibre", "Starlink Malaysia", "U Mobile ULTRA5G", "DNB 5G", "Maxis", "Unifi", "Yes 5G", "TIME"],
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
    title: "Sinyal — Compare Malaysian Mobile, 5G Home & Fibre Plans",
    description: siteDescription,
    url: `${siteUrl}/`,
    images: [{ url: asset("/og.png"), width: 1200, height: 630, alt: "Sinyal — compare Malaysian mobile, 5G home and fibre broadband plans" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sinyal — Compare Malaysian Mobile, 5G Home & Fibre Plans",
    description: siteDescription,
    images: [asset("/og.png")],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#121214",
  colorScheme: "dark light",
};

const themeInitScript = `(function(){try{var t=localStorage.getItem('sinyal-theme');if(t==='light'||t==='dark'){document.documentElement.dataset.theme=t;}else{document.documentElement.dataset.theme='dark';}}catch(e){document.documentElement.dataset.theme='dark';}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-MY" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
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
