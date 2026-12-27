"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Menu, Moon, Scale, Search, Sun, X } from "lucide-react";
import { Logo } from "./logo";
import { ProviderLogo } from "./provider-mark";
import { useCompare } from "./compare-provider";
import { catalog, effectivePrice, getCatalogStats, getProvider } from "@/lib/catalog";
import { formatRM } from "@/lib/format";

const NAV_ITEMS = [
  { href: "/plans/", label: "Plans" },
  { href: "/providers/", label: "Providers" },
  { href: "/plans/?category=fibre", label: "Fibre" },
  { href: "/plans/?category=home5g", label: "5G Home" },
  { href: "/guides/", label: "Guides" },
  { href: "/about/", label: "About" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { items } = useCompare();
  const stats = getCatalogStats();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const current = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    setTheme(current);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (searchOpen) setTimeout(() => searchInputRef.current?.focus(), 40);
  }, [searchOpen]);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("sinyal-theme", next); } catch { /* ignore */ }
  };

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return catalog.plans.filter((p) => p.featured).slice(0, 6);
    return catalog.plans.filter((p) => {
      const prov = getProvider(p.providerId);
      return `${p.name} ${prov?.name ?? ""} ${p.category} ${p.fiveGMode ?? ""} ${p.dataShort ?? ""}`.toLowerCase().includes(q);
    }).slice(0, 8);
  }, [query]);

  const clean = pathname.replace(/\/+$/, "") || "/";

  return (
    <>
      <div className="disclosure-bar">
        <div className="container disclosure-inner">
          <span>Independent Malaysian telco comparison — no paid placements. <Link href="/methodology/">How we verify data</Link></span>
        </div>
      </div>
      <header className="site-header">
        <div className="container header-inner">
          <div className="header-left">
            <Link href="/" className="brand-link" aria-label="Sinyal home">
              <Logo />
            </Link>
            <nav className="header-nav" aria-label="Primary navigation">
              {NAV_ITEMS.map((item) => {
                const target = item.href.split("?")[0].replace(/\/+$/, "");
                const active = !item.href.includes("?") && (clean === target || (target !== "" && clean.startsWith(`${target}/`)));
                return (
                  <Link key={item.href} href={item.href} className={`nav-link${active ? " is-active" : ""}`}>
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="header-actions">
            <Link href="/compare/" className={`header-icon-pill${items.length > 0 ? " has-items" : ""}`} aria-label={`Compare plans (${items.length} selected)`}>
              <Scale size={16} aria-hidden="true" />
              <span className="hide-sm">Compare</span>
              {items.length > 0 && <span className="nav-badge">{items.length}</span>}
            </Link>
            <button type="button" className="header-icon-btn" onClick={() => setSearchOpen(true)} aria-label="Search plans and providers">
              <Search size={17} aria-hidden="true" />
            </button>
            <button type="button" className="header-icon-btn" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}>
              {theme === "dark" ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
            </button>
            <button
              type="button"
              className="header-icon-btn mobile-toggle"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile navigation">
            <div className="container mobile-menu-inner">
              <Link href="/plans/" onClick={() => setMenuOpen(false)}>All plans</Link>
              <Link href="/plans/?category=prepaid" onClick={() => setMenuOpen(false)}>Prepaid plans</Link>
              <Link href="/plans/?category=postpaid" onClick={() => setMenuOpen(false)}>Postpaid plans</Link>
              <Link href="/plans/?category=home5g" onClick={() => setMenuOpen(false)}>5G Home & Starlink</Link>
              <Link href="/plans/?category=fibre" onClick={() => setMenuOpen(false)}>Fibre broadband</Link>
              <Link href="/providers/" onClick={() => setMenuOpen(false)}>Providers & Closed Telcos</Link>
              <Link href="/guides/" onClick={() => setMenuOpen(false)}>Guides & MNP Port-Out</Link>
              <Link href="/compare/" onClick={() => setMenuOpen(false)}>Compare ({items.length})</Link>
              <Link href="/about/" onClick={() => setMenuOpen(false)}>About & Methodology</Link>
            </div>
          </nav>
        )}
      </header>

      <div className="promo-ribbon">
        <div className="container promo-ribbon-inner">
          <Link href="/plans/" className="promo-ribbon-link">
            <span>Updated 27 Dec 2026: {stats.plans} plans across {stats.activeProviders} active providers — now with CelcomDigi Spark eSIM, Astro Fibre, Allo & Starlink</span>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>

      {searchOpen && (
        <div className="search-modal-backdrop" role="dialog" aria-modal="true" aria-label="Quick plan search" onClick={() => setSearchOpen(false)}>
          <div className="search-modal" onClick={(e) => e.stopPropagation()}>
            <form
              className="search-modal-form"
              onSubmit={(e) => {
                e.preventDefault();
                setSearchOpen(false);
                router.push(query.trim() ? `/plans/?q=${encodeURIComponent(query.trim())}` : "/plans/");
              }}
            >
              <Search size={18} aria-hidden="true" />
              <input
                ref={searchInputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search plans, telcos, 5G SA, router, Borneo, Spark, Allo…"
                aria-label="Search plans and providers"
              />
              <button type="button" className="search-modal-close" onClick={() => setSearchOpen(false)} aria-label="Close search">
                <X size={16} aria-hidden="true" />
              </button>
            </form>
            <div className="search-modal-results">
              <p className="search-modal-label">{query.trim() ? `Top matches (${matches.length})` : "Popular plans"}</p>
              {matches.length === 0 ? (
                <p className="search-modal-empty">No direct matches — press Enter to search all {stats.plans} plans.</p>
              ) : (
                <ul>
                  {matches.map((plan) => {
                    const provider = getProvider(plan.providerId);
                    return (
                      <li key={plan.id}>
                        <Link href={`/plans/${plan.id}/`} onClick={() => setSearchOpen(false)} className="search-result-row">
                          <span className="search-result-left">
                            {provider && <ProviderLogo provider={provider} size="sm" />}
                            <span>
                              <strong>{plan.name}</strong>
                              <small>{plan.dataShort} · {plan.fiveGMode}</small>
                            </span>
                          </span>
                          <span className="search-result-price">
                            {plan.billingCycle === "annual" && plan.annualPrice ? `RM${plan.annualPrice}/yr` : `${formatRM(effectivePrice(plan))}/mo`}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
