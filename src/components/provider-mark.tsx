/* eslint-disable @next/next/no-img-element */
import type { Provider } from "@/lib/types";
import { asset } from "@/lib/site";

interface ProviderMarkProps {
  provider: Provider;
  size?: "sm" | "md" | "lg";
  variant?: "color" | "mono";
}

type ColorTreatment = "full" | "plate-dark" | "invert-dark" | "darken-light" | "plate-light";

interface LogoSpec {
  file: string;
  colorMode: ColorTreatment;
  monoMode: "white" | "pill";
  withLabel?: boolean;
  labelText?: string;
}

const LOGO_SPECS: Record<string, LogoSpec> = {
  umobile: { file: "umobile.svg", colorMode: "full", monoMode: "pill", withLabel: true, labelText: "U Mobile" },
  unifi: { file: "unifi.svg", colorMode: "plate-dark", monoMode: "white" },
  celcomdigi: { file: "celcomdigi.svg", colorMode: "plate-dark", monoMode: "white" },
  spark: { file: "spark.svg", colorMode: "plate-light", monoMode: "white" },
  maxis: { file: "maxis.svg", colorMode: "plate-dark", monoMode: "white" },
  yes: { file: "yes.png", colorMode: "full", monoMode: "pill", withLabel: true, labelText: "Yes 5G" },
  hotlink: { file: "hotlink.svg", colorMode: "full", monoMode: "white" },
  time: { file: "time.png", colorMode: "invert-dark", monoMode: "white" },
  allo: { file: "allo.png", colorMode: "plate-dark", monoMode: "white" },
  astro: { file: "astro.svg", colorMode: "full", monoMode: "white" },
  viewqwest: { file: "viewqwest.png", colorMode: "plate-light", monoMode: "white" },
  starlink: { file: "starlink.png", colorMode: "darken-light", monoMode: "white" },
  tunetalk: { file: "tunetalk.webp", colorMode: "full", monoMode: "pill", withLabel: true, labelText: "Tune Talk" },
  onexox: { file: "onexox.png", colorMode: "full", monoMode: "white" },
  eastel: { file: "eastel.svg", colorMode: "darken-light", monoMode: "white" },
  vibe: { file: "vibe.webp", colorMode: "full", monoMode: "white" },
  redone: { file: "redone.png", colorMode: "full", monoMode: "pill" },
  beone: { file: "beone.png", colorMode: "darken-light", monoMode: "white" },
  cmlink: { file: "cmlink.png", colorMode: "full", monoMode: "white" },
  tonewow: { file: "tonewow.svg", colorMode: "plate-dark", monoMode: "white" },
  hellosim: { file: "hellosim.webp", colorMode: "full", monoMode: "pill", withLabel: true, labelText: "HelloSIM" },
  life: { file: "life.png", colorMode: "invert-dark", monoMode: "white", withLabel: true, labelText: "LIFE" },
  halo: { file: "halo.png", colorMode: "full", monoMode: "pill", withLabel: true, labelText: "Halo Telco" },
  mcalls: { file: "mcalls.png", colorMode: "plate-dark", monoMode: "white" },
  speakout: { file: "speakout.png", colorMode: "plate-light", monoMode: "white" },
};

export function ProviderLogo({ provider, size = "md", variant = "color" }: ProviderMarkProps) {
  const spec = LOGO_SPECS[provider.id];
  const file = provider.logoFile ?? spec?.file;

  if (!file) {
    return <span className="provider-logo-fallback">{provider.name}</span>;
  }

  const isMono = variant === "mono";
  const imgHeight = size === "sm" ? (spec?.withLabel ? 20 : 19) : size === "lg" ? 30 : 23;
  const maxWidth = size === "sm" ? 112 : size === "lg" ? 168 : 132;

  const badgeClass = isMono
    ? (spec?.monoMode === "pill" ? "provider-logo-badge is-brand-pill" : "provider-logo-badge")
    : spec?.colorMode === "plate-dark"
      ? "provider-logo-badge is-plate-dark"
      : spec?.colorMode === "plate-light"
        ? "provider-logo-badge is-plate-light"
        : "provider-logo-badge";

  const imgClass = isMono
    ? (spec?.monoMode === "white" ? "provider-logo-img is-white-mono" : "provider-logo-img")
    : spec?.colorMode === "invert-dark"
      ? "provider-logo-img is-invert-dark"
      : spec?.colorMode === "darken-light"
        ? "provider-logo-img is-darken-light"
        : "provider-logo-img";

  return (
    <span className={`provider-logo-wrap is-${size}${isMono ? " is-mono" : ""}`}>
      <span className={badgeClass}>
        <img
          src={asset(`/logos/${file}`)}
          alt={provider.name}
          className={imgClass}
          style={{ height: imgHeight, maxWidth }}
          loading="eager"
          decoding="async"
        />
      </span>
      {spec?.withLabel && (
        <span className="provider-logo-label">{spec.labelText ?? provider.name}</span>
      )}
    </span>
  );
}

export function ProviderMark({ provider, size = "md" }: { provider: Provider; size?: "sm" | "md" | "lg" }) {
  return (
    <span className="provider-mark-inline">
      <ProviderLogo provider={provider} size={size} variant="color" />
    </span>
  );
}
