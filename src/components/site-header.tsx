"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ArrowUpRight, Menu, Scale, X } from "lucide-react";
import { Logo } from "./logo";
import { useCompare } from "./compare-provider";
import { catalog } from "@/lib/catalog";

const NAV_ITEMS = [
  { href: "/plans/", label: "All plans" },
  { href: "/providers/", label: "Providers" },
  { href: "/guides/", label: "Guides" },
  { href: "/about/", label: "About" },
];

const QUICK_LINKS = [
  { href: "/plans/?category=prepaid", label: "Prepaid" },
  { href: "/plans/?category=postpaid", label: "Postpaid" },
  { href: "/plans/?category=home5g", label: "5G Home" },
  { href: "/plans/?category=fibre", label: "Fibre" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { items } = useCompare();
  const cleanPath = pathname.replace(/\/+$/, "") || "/";

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open]);

  const isActive = (href: string) => {
    const target = href.replace(/\/+$/, "");
    return cleanPath === target || cleanPath.startsWith(`${target}/`);
  };

  return (
    <div className="site-top">
      <div className="announcement">
        <div className="container">
          <span className="announcement-dot" aria-hidden="true" />
          <span className="announcement-long">Compare {catalog.plans.length} mobile, 5G home &amp; fibre plans from {catalog.providers.length} providers · Independently researched · reviewed {catalog.meta.updateLabel}</span>
          <span className="announcement-short">{catalog.plans.length} plans · {catalog.providers.length} providers · reviewed {catalog.meta.updateLabel}</span>
          <Link href="/methodology/">How we research <ArrowUpRight size={12} aria-hidden="true" /></Link>
        </div>
      </div>
      <header className="site-header">
        <div className="container header-inner">
          <Logo />
          <nav className="main-nav" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <Link key={item.href} href={item.href} className={`nav-link ${isActive(item.href) ? "is-active" : ""}`.trim()} aria-current={isActive(item.href) ? "page" : undefined}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <Link href="/compare/" className="btn btn-ghost btn-sm header-compare">
              <Scale size={16} aria-hidden="true" /> Compare
              {items.length > 0 && <span className="header-compare-count" aria-hidden="true">{items.length}</span>}
              <span className="sr-only">{items.length > 0 ? `${items.length} plans in your shortlist` : "plans in your shortlist"}</span>
            </Link>
            <Link href="/plans/" className="btn btn-primary btn-sm">
              Compare Plans <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <button type="button" className="mobile-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((value) => !value)}>
              {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>
      <div id="mobile-menu" className="mobile-menu" hidden={!open}>
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label} <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          ))}
        </nav>
        <div className="mobile-quick-links" aria-label="Plan categories">
          {QUICK_LINKS.map((item) => (
            <Link key={item.href} href={item.href} className="mobile-quick-link" onClick={() => setOpen(false)}>{item.label}</Link>
          ))}
        </div>
        <div className="mobile-menu-actions">
          <Link href="/compare/" className="btn btn-outline btn-block" onClick={() => setOpen(false)}><Scale size={16} aria-hidden="true" /> Compare {items.length > 0 ? `(${items.length})` : ""}</Link>
          <Link href="/plans/" className="btn btn-primary btn-block" onClick={() => setOpen(false)}>Compare Plans <ArrowRight size={15} aria-hidden="true" /></Link>
        </div>
      </div>
    </div>
  );
}
