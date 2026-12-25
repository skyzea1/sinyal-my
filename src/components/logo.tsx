import Link from "next/link";

export function LogoMark({ size = 36 }: { size?: number }) {
  return (
    <svg className="logo-mark" width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <rect width="40" height="40" rx="13" fill="#0070D5" />
      <circle cx="20" cy="20" r="3.8" fill="#FFFFFF" />
      <path d="M13.4 13.8a8.8 8.8 0 0 0 0 12.4" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M26.6 13.8a8.8 8.8 0 0 1 0 12.4" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M8.7 9.2a14.9 14.9 0 0 0 0 21.6" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.5" />
      <path d="M31.3 9.2a14.9 14.9 0 0 1 0 21.6" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.5" />
    </svg>
  );
}

export function Logo({ onDark = false, className = "" }: { onDark?: boolean; className?: string }) {
  return (
    <Link href="/" className={`logo ${onDark ? "on-dark" : ""} ${className}`.trim()} aria-label="Sinyal — home">
      <LogoMark />
      <span className="logo-word">
        sinyal<span className="logo-dot" aria-hidden="true" />
      </span>
    </Link>
  );
}
