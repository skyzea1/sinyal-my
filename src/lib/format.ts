export function formatRM(value: number | null | undefined, options: { decimals?: boolean } = {}): string {
  if (value === null || value === undefined || !Number.isFinite(value)) return "Check price";
  const hasDecimals = Math.abs(value % 1) > 0.001;
  const formatted = options.decimals || hasDecimals ? value.toFixed(2) : String(Math.round(value));
  return `RM${formatted}`;
}

export function formatSpeed(mbps: number | null | undefined): string {
  if (!mbps) return "Speed not listed";
  if (mbps >= 1000) {
    const gbps = mbps / 1000;
    return `${Number.isInteger(gbps) ? gbps : gbps.toFixed(1)}Gbps`;
  }
  return `${mbps}Mbps`;
}

export function formatContract(months: number | null | undefined): string {
  if (months === null || months === undefined) return "Check terms";
  if (months === 0) return "No contract";
  return `${months}-month contract`;
}

export function formatCount(value: number): string {
  return new Intl.NumberFormat("en-MY").format(value);
}

export function formatDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00+08:00`);
  return new Intl.DateTimeFormat("en-MY", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kuala_Lumpur" }).format(date);
}

export function pluralize(count: number, singular: string, plural = `${singular}s`): string {
  return `${count} ${count === 1 ? singular : plural}`;
}

export function titleCase(value: string): string {
  return value.replace(/[-_]/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export function withTax(amount: number, sstIncluded: boolean | undefined, applySst: boolean): number {
  if (!applySst || sstIncluded) return amount;
  return Number((amount * 1.06).toFixed(2));
}

export function computePlanCost(params: {
  price: number;
  promoPrice?: number | null;
  promoMonths?: number | null;
  months: number;
  sstIncluded?: boolean;
  includeSst: boolean;
  upfrontHardware?: number;
}) {
  const { price, promoPrice, promoMonths, months, sstIncluded, includeSst, upfrontHardware = 0 } = params;
  const activePromo = typeof promoPrice === "number" && promoPrice < price ? promoPrice : null;
  const discountedMonths = activePromo ? (promoMonths ? Math.min(promoMonths, months) : months) : 0;
  const standardMonths = Math.max(0, months - discountedMonths);
  const promoMonthly = withTax(activePromo ?? price, sstIncluded, includeSst);
  const standardMonthly = withTax(price, sstIncluded, includeSst);
  const recurringTotal = discountedMonths * promoMonthly + standardMonths * standardMonthly;
  const total = recurringTotal + upfrontHardware;
  const effectiveMonthly = months > 0 ? total / months : promoMonthly;
  const savings = activePromo ? (standardMonthly - promoMonthly) * discountedMonths : 0;
  return {
    firstMonth: promoMonthly + upfrontHardware,
    promoMonthly,
    standardMonthly,
    discountedMonths,
    standardMonths,
    total,
    effectiveMonthly,
    savings,
  };
}
