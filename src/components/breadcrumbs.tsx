import Link from "next/link";

export interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const normalized = items[0]?.label === "Home" ? items : [{ label: "Home", href: "/" }, ...items];
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      {normalized.map((item, idx) => (
        <span key={`${item.label}-${idx}`} style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
          {idx > 0 && <span aria-hidden="true">›</span>}
          {item.href && idx < normalized.length - 1 ? (
            <Link href={item.href}>{item.label}</Link>
          ) : (
            <span aria-current={idx === normalized.length - 1 ? "page" : undefined}>{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
