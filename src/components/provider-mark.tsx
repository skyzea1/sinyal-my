import type { CSSProperties } from "react";
import type { Provider } from "@/lib/types";

function contrastInk(hex: string): string {
  const value = hex.replace("#", "");
  if (value.length !== 6) return "#ffffff";
  const r = parseInt(value.slice(0, 2), 16) / 255;
  const g = parseInt(value.slice(2, 4), 16) / 255;
  const b = parseInt(value.slice(4, 6), 16) / 255;
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance > 0.64 ? "#0b1b2a" : "#ffffff";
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
