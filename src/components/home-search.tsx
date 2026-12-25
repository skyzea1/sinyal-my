"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Search } from "lucide-react";

const TRENDING = [
  { label: "Under RM30", href: "/plans/?max=30&sort=price-asc" },
  { label: "Unlimited data", href: "/plans/?features=unlimited" },
  { label: "No lock-in", href: "/plans/?contract=no-contract" },
  { label: "1Gbps fibre", href: "/plans/?category=fibre&q=1Gbps" },
];

export function HomeSearch() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = query.trim();
    router.push(trimmed ? `/plans/?q=${encodeURIComponent(trimmed)}` : "/plans/");
  };

  return (
    <div>
      <form className="hero-search" role="search" onSubmit={onSubmit}>
        <Search className="hero-search-icon" size={19} aria-hidden="true" />
        <label htmlFor="hero-plan-search" className="sr-only">Search mobile and broadband plans</label>
        <input
          id="hero-plan-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Try “Yes 5G”, “unlimited”, or “1Gbps fibre”"
          autoComplete="off"
        />
        <button type="submit" className="btn btn-primary">
          Search plans <ArrowRight size={16} aria-hidden="true" />
        </button>
      </form>
      <div className="hero-trends">
        <span className="hero-trends-label">Popular right now</span>
        {TRENDING.map((item) => (
          <Link key={item.href} href={item.href} className="hero-trend">{item.label}</Link>
        ))}
      </div>
    </div>
  );
}
