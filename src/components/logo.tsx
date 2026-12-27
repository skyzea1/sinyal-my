export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="brand-logo">
      <svg className="brand-logo-mark" width="30" height="30" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="sinyal-logo-grad" x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="55%" stopColor="#0070D5" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="16" fill="url(#sinyal-logo-grad)" />
        <path d="M20.5 22.5a16.5 16.5 0 0 0 0 19M43.5 22.5a16.5 16.5 0 0 1 0 19" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" opacity="0.68" />
        <path d="M25.5 26.5a10 10 0 0 0 0 11M38.5 26.5a10 10 0 0 1 0 11" stroke="#fff" strokeWidth="3.8" strokeLinecap="round" />
        <circle cx="32" cy="32" r="4.8" fill="#fff" />
        <path d="M32 38v10" stroke="#fff" strokeWidth="3.8" strokeLinecap="round" />
      </svg>
      {!compact && (
        <span className="brand-wordmark">
          Sinyal<span className="brand-wordmark-tld">MY</span>
        </span>
      )}
    </span>
  );
}
