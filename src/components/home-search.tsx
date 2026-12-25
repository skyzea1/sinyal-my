"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

const QUICK_LINKS = [
  { label: "Best Prepaid Plans", href: "/plans/?category=prepaid&sort=recommended" },
  { label: "Best 5G Home Plans", href: "/plans/?category=home5g&sort=recommended" },
  { label: "Best Fibre Plans", href: "/plans/?category=fibre&sort=recommended" },
  { label: "Under RM30", href: "/plans/?max=30&sort=price-asc" },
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
    <div className="hero-search-wrap">
      <form className="hero-search" role="search" onSubmit={onSubmit}>
        <Search className="hero-search-icon" size={18} aria-hidden="true" />
        <label htmlFor="hero-plan-search" className="sr-only">Search mobile and broadband plans</label>
        <input
          id="hero-plan-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search plans, providers, or features..."
          autoComplete="off"
        />
        <button type="submit" className="btn btn-blue">
          Search
        </button>
      </form>
      <div className="hero-trends">
        {QUICK_LINKS.map((item) => (
          <Link key={item.href} href={item.href} className="hero-trend">{item.label}</Link>
        ))}
      </div>
    </div>
  );
}
