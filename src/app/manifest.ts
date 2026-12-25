import type { MetadataRoute } from "next";
import { asset, siteDescription, siteName } from "@/lib/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Sinyal — Malaysian plans, made clear",
    short_name: siteName,
    description: siteDescription,
    start_url: asset("/"),
    display: "standalone",
    background_color: "#f7f4ec",
    theme_color: "#0b1b2a",
    icons: [{ src: asset("/favicon.svg"), sizes: "any", type: "image/svg+xml", purpose: "any" }],
  };
}
