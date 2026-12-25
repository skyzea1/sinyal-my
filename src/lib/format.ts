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
  if (months === 0) return "No lock-in";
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
