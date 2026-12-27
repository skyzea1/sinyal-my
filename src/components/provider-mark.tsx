import type { Provider } from "@/lib/types";

interface ProviderMarkProps {
  provider: Provider;
  size?: "sm" | "md" | "lg";
  variant?: "color" | "mono";
}

export function ProviderLogo({ provider, size = "md", variant = "color" }: ProviderMarkProps) {
  const h = size === "sm" ? 18 : size === "lg" ? 30 : 22;
  const fg = variant === "mono" ? "#FFFFFF" : provider.color;
  const textPrimary = variant === "mono" ? "#FFFFFF" : "var(--text)";
  const accent = variant === "mono" ? "rgba(255,255,255,0.88)" : provider.color;

  switch (provider.id) {
    case "umobile":
      return (
        <svg height={h} viewBox="0 0 132 32" fill="none" className="provider-svg" aria-label={provider.name}>
          <rect x="1" y="3" width="26" height="26" rx="8" fill={variant === "mono" ? "rgba(255,255,255,0.22)" : "#FF6A00"} />
          <path d="M9 9.5v8.2a5 5 0 0 0 10 0V9.5" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" />
          <text x="34" y="22" fill={textPrimary} fontSize="16" fontWeight="800" letterSpacing="-0.03em" fontFamily="Inter,system-ui,sans-serif">U Mobile</text>
        </svg>
      );
    case "unifi":
      return (
        <svg height={h} viewBox="0 0 104 32" fill="none" className="provider-svg" aria-label={provider.name}>
          <path d="M4 11c5-5 13-5 18 0" stroke={accent} strokeWidth="3" strokeLinecap="round" />
          <circle cx="13" cy="19" r="3.5" fill={accent} />
          <text x="27" y="23" fill={textPrimary} fontSize="20" fontWeight="800" letterSpacing="-0.04em" fontFamily="Inter,system-ui,sans-serif">unifi</text>
        </svg>
      );
    case "celcomdigi":
      return (
        <svg height={h} viewBox="0 0 154 32" fill="none" className="provider-svg" aria-label={provider.name}>
          <circle cx="11" cy="16" r="8" stroke={variant === "mono" ? "#fff" : "#0066FF"} strokeWidth="3.5" />
          <circle cx="21" cy="16" r="8" stroke={variant === "mono" ? "rgba(255,255,255,0.75)" : "#FACC15"} strokeWidth="3.5" />
          <text x="35" y="22" fill={textPrimary} fontSize="15.5" fontWeight="800" letterSpacing="-0.03em" fontFamily="Inter,system-ui,sans-serif">CelcomDigi</text>
        </svg>
      );
    case "spark":
      return (
        <svg height={h} viewBox="0 0 120 32" fill="none" className="provider-svg" aria-label={provider.name}>
          <path d="M14 4l2.8 8.2L25 15l-8.2 2.8L14 26l-2.8-8.2L3 15l8.2-2.8L14 4Z" fill={accent} />
          <text x="31" y="22" fill={textPrimary} fontSize="16" fontWeight="900" letterSpacing="0.04em" fontFamily="Inter,system-ui,sans-serif">SPARK</text>
        </svg>
      );
    case "maxis":
      return (
        <svg height={h} viewBox="0 0 106 32" fill="none" className="provider-svg" aria-label={provider.name}>
          <circle cx="10" cy="16" r="6.5" fill={accent} />
          <circle cx="10" cy="16" r="2.5" fill={variant === "mono" ? "#00B140" : "#fff"} />
          <text x="23" y="22.5" fill={textPrimary} fontSize="19" fontWeight="800" letterSpacing="-0.04em" fontFamily="Inter,system-ui,sans-serif">maxis</text>
        </svg>
      );
    case "yes":
      return (
        <svg height={h} viewBox="0 0 108 32" fill="none" className="provider-svg" aria-label={provider.name}>
          <rect x="1" y="4" width="24" height="24" rx="12" fill={variant === "mono" ? "rgba(255,255,255,0.22)" : "#8B5CF6"} />
          <path d="M8 11l5 7 5-7M13 18v5" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <text x="31" y="22" fill={textPrimary} fontSize="17.5" fontWeight="800" letterSpacing="-0.03em" fontFamily="Inter,system-ui,sans-serif">yes</text>
          <text x="67" y="21" fill={accent} fontSize="12.5" fontWeight="800" fontFamily="Inter,system-ui,sans-serif">5G</text>
        </svg>
      );
    case "hotlink":
      return (
        <svg height={h} viewBox="0 0 116 32" fill="none" className="provider-svg" aria-label={provider.name}>
          <path d="M15 4L6 18h7l-2 10 11-15h-7l0-9Z" fill={accent} />
          <text x="28" y="22" fill={textPrimary} fontSize="17" fontWeight="800" letterSpacing="-0.03em" fontFamily="Inter,system-ui,sans-serif">hotlink</text>
        </svg>
      );
    case "time":
      return (
        <svg height={h} viewBox="0 0 102 32" fill="none" className="provider-svg" aria-label={provider.name}>
          <text x="2" y="22" fill={fg} fontSize="20" fontWeight="900" letterSpacing="0.06em" fontFamily="Inter,system-ui,sans-serif">TIME</text>
          <rect x="2" y="25.5" width="62" height="2.8" rx="1.4" fill={accent} />
        </svg>
      );
    case "allo":
      return (
        <svg height={h} viewBox="0 0 118 32" fill="none" className="provider-svg" aria-label={provider.name}>
          <path d="M6 16a6 6 0 1 1 12 0 6 6 0 1 1 12 0 6 6 0 1 1-12 0" stroke={accent} strokeWidth="3" strokeLinecap="round" />
          <text x="36" y="22" fill={textPrimary} fontSize="17.5" fontWeight="800" letterSpacing="-0.03em" fontFamily="Inter,system-ui,sans-serif">allo</text>
        </svg>
      );
    case "astro":
      return (
        <svg height={h} viewBox="0 0 144 32" fill="none" className="provider-svg" aria-label={provider.name}>
          <circle cx="14" cy="16" r="9" stroke={accent} strokeWidth="3" />
          <circle cx="14" cy="16" r="3.5" fill={accent} />
          <text x="30" y="22" fill={textPrimary} fontSize="16" fontWeight="800" letterSpacing="-0.03em" fontFamily="Inter,system-ui,sans-serif">astro fibre</text>
        </svg>
      );
    case "viewqwest":
      return (
        <svg height={h} viewBox="0 0 148 32" fill="none" className="provider-svg" aria-label={provider.name}>
          <path d="M4 9l8 15 8-15" stroke={accent} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
          <text x="26" y="22" fill={textPrimary} fontSize="15.5" fontWeight="800" letterSpacing="-0.02em" fontFamily="Inter,system-ui,sans-serif">ViewQwest</text>
        </svg>
      );
    case "starlink":
      return (
        <svg height={h} viewBox="0 0 146 32" fill="none" className="provider-svg" aria-label={provider.name}>
          <path d="M4 22C9 11 19 6 29 7" stroke={accent} strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="23" cy="12" r="2.5" fill={accent} />
          <text x="34" y="21.5" fill={textPrimary} fontSize="14.5" fontWeight="800" letterSpacing="0.14em" fontFamily="Inter,system-ui,sans-serif">STARLINK</text>
        </svg>
      );
    case "tunetalk":
      return (
        <svg height={h} viewBox="0 0 132 32" fill="none" className="provider-svg" aria-label={provider.name}>
          <rect x="2" y="6" width="20" height="16" rx="6" fill={accent} />
          <path d="M8 22l-3 5 8-5" fill={accent} />
          <text x="28" y="22" fill={textPrimary} fontSize="16" fontWeight="800" letterSpacing="-0.03em" fontFamily="Inter,system-ui,sans-serif">Tune Talk</text>
        </svg>
      );
    case "onexox":
      return (
        <svg height={h} viewBox="0 0 128 32" fill="none" className="provider-svg" aria-label={provider.name}>
          <path d="M5 9l14 14M19 9L5 23" stroke={accent} strokeWidth="3.5" strokeLinecap="round" />
          <text x="26" y="22" fill={textPrimary} fontSize="16" fontWeight="900" letterSpacing="0.02em" fontFamily="Inter,system-ui,sans-serif">ONEXOX</text>
        </svg>
      );
    case "eastel":
      return (
        <svg height={h} viewBox="0 0 116 32" fill="none" className="provider-svg" aria-label={provider.name}>
          <path d="M4 9h14M4 16h11M4 23h14" stroke={accent} strokeWidth="3.2" strokeLinecap="round" />
          <text x="25" y="22" fill={textPrimary} fontSize="16" fontWeight="900" letterSpacing="0.06em" fontFamily="Inter,system-ui,sans-serif">EASTEL</text>
        </svg>
      );
    case "vibe":
      return (
        <svg height={h} viewBox="0 0 106 32" fill="none" className="provider-svg" aria-label={provider.name}>
          <path d="M4 8l7 16 7-16" stroke={accent} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
          <text x="25" y="22" fill={textPrimary} fontSize="17" fontWeight="900" letterSpacing="0.06em" fontFamily="Inter,system-ui,sans-serif">VIBE</text>
        </svg>
      );
    case "redone":
      return (
        <svg height={h} viewBox="0 0 118 32" fill="none" className="provider-svg" aria-label={provider.name}>
          <circle cx="11" cy="16" r="8" fill={accent} />
          <text x="25" y="22" fill={textPrimary} fontSize="17" fontWeight="800" letterSpacing="-0.03em" fontFamily="Inter,system-ui,sans-serif">red<tspan fill={fg} fontWeight="900">ONE</tspan></text>
        </svg>
      );
    case "beone":
      return (
        <svg height={h} viewBox="0 0 120 32" fill="none" className="provider-svg" aria-label={provider.name}>
          <rect x="2" y="6" width="20" height="20" rx="6" stroke={accent} strokeWidth="3" />
          <text x="8" y="21" fill={accent} fontSize="12" fontWeight="900" fontFamily="Inter,system-ui,sans-serif">1</text>
          <text x="28" y="22" fill={textPrimary} fontSize="16.5" fontWeight="800" letterSpacing="-0.02em" fontFamily="Inter,system-ui,sans-serif">BeONE</text>
        </svg>
      );
    case "cmlink":
      return (
        <svg height={h} viewBox="0 0 122 32" fill="none" className="provider-svg" aria-label={provider.name}>
          <path d="M8 16a6 6 0 0 1 6-6h4M18 16a6 6 0 0 1-6 6H8" stroke={accent} strokeWidth="3" strokeLinecap="round" />
          <text x="26" y="22" fill={textPrimary} fontSize="16" fontWeight="800" letterSpacing="-0.02em" fontFamily="Inter,system-ui,sans-serif">CMLink</text>
        </svg>
      );
    case "tonewow":
      return (
        <svg height={h} viewBox="0 0 142 32" fill="none" className="provider-svg" aria-label={provider.name}>
          <circle cx="11" cy="16" r="8" stroke={accent} strokeWidth="3" />
          <path d="M11 11v5" stroke={accent} strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="11" cy="20" r="1.4" fill={accent} />
          <text x="26" y="22" fill={textPrimary} fontSize="15.5" fontWeight="900" letterSpacing="0.01em" fontFamily="Inter,system-ui,sans-serif">TONE WOW</text>
        </svg>
      );
    case "hellosim":
      return (
        <svg height={h} viewBox="0 0 132 32" fill="none" className="provider-svg" aria-label={provider.name}>
          <rect x="3" y="6" width="16" height="20" rx="3" stroke={accent} strokeWidth="2.8" />
          <path d="M7 14h8M7 19h5" stroke={accent} strokeWidth="2.4" strokeLinecap="round" />
          <text x="26" y="22" fill={textPrimary} fontSize="16" fontWeight="800" letterSpacing="-0.02em" fontFamily="Inter,system-ui,sans-serif">HelloSIM</text>
        </svg>
      );
    case "life":
      return (
        <svg height={h} viewBox="0 0 118 32" fill="none" className="provider-svg" aria-label={provider.name}>
          <path d="M11 6v20M4 16h14" stroke={accent} strokeWidth="3.4" strokeLinecap="round" />
          <text x="25" y="22" fill={textPrimary} fontSize="16" fontWeight="800" letterSpacing="0.02em" fontFamily="Inter,system-ui,sans-serif">LIFE Telco</text>
        </svg>
      );
    default:
      return (
        <svg height={h} viewBox="0 0 130 32" fill="none" className="provider-svg" aria-label={provider.name}>
          <circle cx="10" cy="16" r="6" fill={accent} />
          <text x="22" y="22" fill={textPrimary} fontSize="15.5" fontWeight="800" letterSpacing="-0.02em" fontFamily="Inter,system-ui,sans-serif">{provider.logoText}</text>
        </svg>
      );
  }
}

export function ProviderMark({ provider, size = "md" }: { provider: Provider; size?: "sm" | "md" | "lg" }) {
  return (
    <span className={`provider-mark-wrap is-${size}`}>
      <ProviderLogo provider={provider} size={size} variant="color" />
    </span>
  );
}
