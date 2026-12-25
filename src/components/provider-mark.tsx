import type { CSSProperties } from "react";
import type { Provider } from "@/lib/types";

function contrastInk(hex: string): string {
  const value = hex.replace("#", "");
  if (value.length !== 6) return "#ffffff";
  const channel = (start: number) => {
    const srgb = parseInt(value.slice(start, start + 2), 16) / 255;
    return srgb <= 0.03928 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
  };
  const luminance = 0.2126 * channel(0) + 0.7152 * channel(2) + 0.0722 * channel(4);
  const contrastWhite = 1.05 / (luminance + 0.05);
  const contrastInk = (luminance + 0.05) / (0.0106 + 0.05);
  return contrastInk >= contrastWhite ? "#0b1b2a" : "#ffffff";
}

const SIZES = { xs: 23, sm: 29, md: 36, lg: 48, xl: 88 } as const;

export function ProviderMark({
  provider,
  size = "md",
  className = "",
}: {
  provider: Provider;
  size?: keyof typeof SIZES;
  className?: string;
}) {
  const pixels = SIZES[size];
  const style = {
    width: pixels,
    height: pixels,
    borderRadius: size === "xl" ? 28 : Math.round(pixels * 0.3),
    background: provider.color,
    color: contrastInk(provider.color),
    fontSize: provider.logoText.length > 4 ? Math.max(8, pixels * 0.21) : provider.logoText.length > 2 ? pixels * 0.29 : pixels * 0.38,
  } as CSSProperties;
  return (
    <span className={`provider-mark ${className}`.trim()} style={style} aria-hidden="true">
      {provider.logoText}
    </span>
  );
}
