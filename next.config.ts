import type { NextConfig } from "next";

const configured = process.env.NEXT_PUBLIC_BASE_PATH ?? "/sinyal-my";
const normalized = configured.replace(/\/$/, "");
const basePath = normalized && !normalized.startsWith("/") ? `/${normalized}` : normalized;

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
