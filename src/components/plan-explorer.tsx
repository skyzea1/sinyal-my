"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Percent, RotateCcw, Search, SlidersHorizontal, Sparkles, Star, X } from "lucide-react";
import {
  CATEGORIES,
  CATEGORY_META,
  FEATURE_FILTERS,
  SORT_OPTIONS,
  type BillingCycleFilter,
  type Category,
  type ContractFilter,
  type FeatureKey,
  type Plan,
  type RegionFilter,
  type SortKey,
} from "@/lib/types";
import {
  catalog,
  effectivePrice,
  filterAndSortPlans,
  getActiveProviders,
  getCategoryCounts,
  getProvider,
  parseBillingCycle,
  parseCategory,
  parseContract,
  parseFeatures,
  parseRegion,
  parseSort,
} from "@/lib/catalog";
import { formatRM } from "@/lib/format";
import { PlanCard } from "./plan-card";
import { ProviderLogo } from "./provider-mark";

const PER_PAGE = 12;

const DEAL_STRIP_IDS = [
  "spark-standard-25",
  "umobile-ultra-prepaid-28",
  "yes-5g-flexi-broadband",
  "allo-fibre-100mbps",
  "time-fibre-home-600mbps",
];

interface ExplorerState {
  q: string;
  category: Category | "all";
  network: string;
  provider: string;
  maxPrice: number | null;
  contract: ContractFilter;
  billingCycle: BillingCycleFilter;
  region: RegionFilter;
  features: FeatureKey[];
  topPicksOnly: boolean;
  includeSst: boolean;
  sort: SortKey;
  page: number;
}

const DEFAULT_STATE: ExplorerState = {
  q: "",
  category: "all",
  network: "all",
  provider: "all",
  maxPrice: null,
  contract: "any",
  billingCycle: "any",
  region: "any",
  features: [],
  topPicksOnly: false,
  includeSst: false,
  sort: "recommended",
  page: 1,
};

export function PlanExplorer({ recommendedOrder }: { recommendedOrder: string[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [hydrated, setHydrated] = useState(false);
  const [state, setState] = useState<ExplorerState>(DEFAULT_STATE);

  const categoryCounts = useMemo(() => getCategoryCounts(), []);
  const activeProviders = useMemo(() => getActiveProviders().sort((a, b) => a.name.localeCompare(b.name)), []);

  useEffect(() => {
    const rawMax = searchParams.get("maxPrice");
    const parsedMax = rawMax ? Number(rawMax) : null;
    const rawPage = Number(searchParams.get("page") ?? "1");
    setState({
      q: searchParams.get("q") ?? "",
      category: parseCategory(searchParams.get("category")),
      network: searchParams.get("network") ?? "all",
      provider: searchParams.get("provider") ?? "all",
      maxPrice: parsedMax && Number.isFinite(parsedMax) && parsedMax > 0 ? parsedMax : null,
      contract: parseContract(searchParams.get("contract")),
      billingCycle: parseBillingCycle(searchParams.get("duration")),
      region: parseRegion(searchParams.get("region")),
      features: parseFeatures(searchParams.get("features")),
      topPicksOnly: searchParams.get("picks") === "1",
      includeSst: searchParams.get("sst") === "1",
      sort: parseSort(searchParams.get("sort")),
      page: Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1,
    });
    setHydrated(true);
  }, [searchParams]);

  const syncUrl = useCallback((next: ExplorerState) => {
    const params = new URLSearchParams();
    if (next.q.trim()) params.set("q", next.q.trim());
    if (next.category !== "all") params.set("category", next.category);
    if (next.network !== "all") params.set("network", next.network);
    if (next.provider !== "all") params.set("provider", next.provider);
    if (next.maxPrice) params.set("maxPrice", String(next.maxPrice));
    if (next.contract !== "any") params.set("contract", next.contract);
    if (next.billingCycle !== "any") params.set("duration", next.billingCycle);
    if (next.region !== "any") params.set("region", next.region);
    if (next.features.length) params.set("features", next.features.join(","));
    if (next.topPicksOnly) params.set("picks", "1");
    if (next.includeSst) params.set("sst", "1");
    if (next.sort !== "recommended") params.set("sort", next.sort);
    if (next.page > 1) params.set("page", String(next.page));
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }, [pathname, router]);

  const update = useCallback((patch: Partial<ExplorerState>) => {
    setState((prev) => {
      const next = { ...prev, ...patch, page: patch.page ?? 1 };
      syncUrl(next);
      return next;
    });
  }, [syncUrl]);

  const toggleFeature = (key: FeatureKey) => {
    const exists = state.features.includes(key);
    update({ features: exists ? state.features.filter((f) => f !== key) : [...state.features, key] });
  };

  const resetAll = () => {
    setState(DEFAULT_STATE);
    syncUrl(DEFAULT_STATE);
  };

  const results = useMemo(() => {
    const base = filterAndSortPlans(catalog.plans, {
      q: state.q,
      category: state.category,
      network: state.network,
      providers: state.provider !== "all" ? [state.provider] : undefined,
      maxPrice: state.maxPrice,
      contract: state.contract,
      billingCycle: state.billingCycle,
      region: state.region,
      features: state.features,
      sort: state.sort,
      recommendedOrder,
    });
    return state.topPicksOnly ? base.filter((p) => p.featured) : base;
  }, [state, recommendedOrder]);

  const totalPages = Math.max(1, Math.ceil(results.length / PER_PAGE));
  const currentPage = Math.min(state.page, totalPages);
  const startIdx = (currentPage - 1) * PER_PAGE;
  const pagePlans = results.slice(startIdx, startIdx + PER_PAGE);

  const dealPlans = useMemo(
    () => DEAL_STRIP_IDS.map((id) => catalog.plans.find((p) => p.id === id)).filter((p): p is Plan => Boolean(p)),
    []
  );

  const chips: { key: string; label: string; clear: () => void }[] = [];
  if (state.category !== "all") chips.push({ key: "cat", label: CATEGORY_META[state.category].plural, clear: () => update({ category: "all" }) });
  if (state.network !== "all") {
    const net = catalog.networks.find((n) => n.id === state.network);
    chips.push({ key: "net", label: net?.name ?? state.network, clear: () => update({ network: "all" }) });
  }
  if (state.provider !== "all") {
    const prov = getProvider(state.provider);
    chips.push({ key: "prov", label: prov?.name ?? state.provider, clear: () => update({ provider: "all" }) });
  }
  if (state.maxPrice) chips.push({ key: "price", label: `Under RM${state.maxPrice}/mo`, clear: () => update({ maxPrice: null }) });
  if (state.contract !== "any") chips.push({ key: "contract", label: state.contract === "no-contract" ? "No contract" : "Contract", clear: () => update({ contract: "any" }) });
  if (state.billingCycle !== "any") chips.push({ key: "dur", label: state.billingCycle === "annual" ? "365-Day / Annual" : "Monthly", clear: () => update({ billingCycle: "any" }) });
  if (state.region !== "any") chips.push({ key: "reg", label: state.region === "borneo" ? "Borneo / Sabah & Sarawak" : "Nationwide", clear: () => update({ region: "any" }) });
  if (state.topPicksOnly) chips.push({ key: "picks", label: "Top Picks", clear: () => update({ topPicksOnly: false }) });
  for (const f of state.features) {
    const meta = FEATURE_FILTERS.find((x) => x.key === f);
    chips.push({ key: `f-${f}`, label: meta?.label ?? f, clear: () => toggleFeature(f) });
  }

  const visiblePages = useMemo(() => {
    const pages: (number | "ellipsis")[] = [];
    for (let i = 1; i <= totalPages; i += 1) {
      if (i === 1 || i === totalPages || Math.abs(i - currentPage) <= 1) {
        pages.push(i);
      } else if (pages[pages.length - 1] !== "ellipsis") {
        pages.push("ellipsis");
      }
    }
    return pages;
  }, [totalPages, currentPage]);

  return (
    <div className="explorer-page">
      <div className="container">
        <div className="explorer-header">
          <h1>Compare Malaysian Phone &amp; Fibre Plans</h1>
          <p>
            Filter {catalog.plans.length} verified plans across {activeProviders.length} active providers by 5G SA, router policy, upload speed, contract and SST.
          </p>
        </div>

        <div className="explorer-search-wrap">
          <Search size={17} className="explorer-search-icon" aria-hidden="true" />
          <input
            type="search"
            className="explorer-search-input"
            value={state.q}
            onChange={(e) => update({ q: e.target.value })}
            placeholder="Search plans, providers, 5G SA, Wi-Fi 7, router, Borneo, Spark, Starlink…"
            aria-label="Search plans or providers"
          />
        </div>

        <div className="category-tabs explorer-tabs" role="tablist" aria-label="Filter by category">
          <button
            type="button"
            role="tab"
            aria-selected={state.category === "all"}
            className={`category-tab${state.category === "all" ? " is-active" : ""}`}
            onClick={() => update({ category: "all" })}
          >
            All Plans <span className="tab-count">{catalog.plans.length}</span>
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={state.category === cat}
              className={`category-tab${state.category === cat ? " is-active" : ""}`}
              onClick={() => update({ category: cat })}
            >
              {CATEGORY_META[cat].label} <span className="tab-count">{categoryCounts[cat]}</span>
            </button>
          ))}
        </div>

        <div className="explorer-filter-bar" aria-label="Plan filters">
          <button
            type="button"
            className={`filter-pill-btn${state.topPicksOnly ? " is-active" : ""}`}
            onClick={() => update({ topPicksOnly: !state.topPicksOnly })}
          >
            <Star size={14} aria-hidden="true" /> Top Picks
          </button>

          <label className="filter-pill-select">
            <span>Network</span>
            <select aria-label="Filter by network" value={state.network} onChange={(e) => update({ network: e.target.value })}>
              <option value="all">All networks</option>
              {catalog.networks.map((net) => (
                <option key={net.id} value={net.id}>{net.name}</option>
              ))}
            </select>
          </label>

          <label className="filter-pill-select">
            <span>Provider</span>
            <select aria-label="Filter by provider" value={state.provider} onChange={(e) => update({ provider: e.target.value })}>
              <option value="all">All providers</option>
              {activeProviders.map((prov) => (
                <option key={prov.id} value={prov.id}>{prov.name}</option>
              ))}
            </select>
          </label>

          <label className="filter-pill-select">
            <span>Budget</span>
            <select aria-label="Filter by budget" value={state.maxPrice ? String(state.maxPrice) : ""} onChange={(e) => update({ maxPrice: e.target.value ? Number(e.target.value) : null })}>
              <option value="">Any price</option>
              <option value="30">Under RM30</option>
              <option value="50">Under RM50</option>
              <option value="80">Under RM80</option>
              <option value="100">Under RM100</option>
              <option value="150">Under RM150</option>
              <option value="200">Under RM200</option>
            </select>
          </label>

          <label className="filter-pill-select">
            <span>Contract</span>
            <select aria-label="Filter by contract" value={state.contract} onChange={(e) => update({ contract: e.target.value as ContractFilter })}>
              <option value="any">Any term</option>
              <option value="no-contract">No contract</option>
              <option value="contract">Has contract</option>
            </select>
          </label>

          <label className="filter-pill-select">
            <span>Duration</span>
            <select aria-label="Filter by billing cycle" value={state.billingCycle} onChange={(e) => update({ billingCycle: e.target.value as BillingCycleFilter })}>
              <option value="any">Monthly &amp; Annual</option>
              <option value="monthly">Monthly plans</option>
              <option value="annual">365-Day / Annual</option>
            </select>
          </label>

          <label className="filter-pill-select">
            <SlidersHorizontal size={13} aria-hidden="true" />
            <select aria-label="Sort plans" value={state.sort} onChange={(e) => update({ sort: e.target.value as SortKey })}>
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.key} value={opt.key}>{opt.label}</option>
              ))}
            </select>
          </label>
        </div>

        <div className="explorer-filter-bar" aria-label="Feature filters">
          {(["unlimited", "5g-sa", "router-ok", "esim", "no-fup", "roaming", "promo"] as FeatureKey[]).map((key) => {
            const meta = FEATURE_FILTERS.find((x) => x.key === key)!;
            const active = state.features.includes(key);
            return (
              <button
                key={key}
                type="button"
                className={`filter-pill-btn${active ? " is-active" : ""}`}
                onClick={() => toggleFeature(key)}
              >
                {meta.label}
              </button>
            );
          })}
          <button
            type="button"
            className={`filter-pill-btn${state.region === "borneo" ? " is-active" : ""}`}
            onClick={() => update({ region: state.region === "borneo" ? "any" : "borneo" })}
          >
            Borneo Plans
          </button>
          <button
            type="button"
            className={`filter-pill-btn${state.includeSst ? " is-active" : ""}`}
            onClick={() => update({ includeSst: !state.includeSst })}
          >
            <Percent size={13} aria-hidden="true" /> Include 6% SST
          </button>
          {(chips.length > 0 || state.q || state.includeSst || state.sort !== "recommended") && (
            <button type="button" className="filter-pill-btn" onClick={resetAll}>
              <RotateCcw size={13} aria-hidden="true" /> Reset
            </button>
          )}
        </div>

        {hydrated && chips.length > 0 && (
          <div className="active-chips" aria-label="Active filters">
            {chips.map((chip) => (
              <button key={chip.key} type="button" className="active-chip" onClick={chip.clear}>
                <span>{chip.label}</span>
                <X size={13} aria-hidden="true" />
              </button>
            ))}
          </div>
        )}

        {currentPage === 1 && !state.q && chips.length === 0 && (
          <div className="deal-strip" style={{ margin: "18px 0 24px" }}>
            {dealPlans.map((plan) => {
              const prov = getProvider(plan.providerId);
              return (
                <Link key={plan.id} href={`/plans/${plan.id}/`} className="deal-card">
                  <div className="deal-card-logo">{prov && <ProviderLogo provider={prov} size="sm" />}</div>
                  <h2 className="deal-card-title">{plan.name} · {formatRM(effectivePrice(plan))}/mo</h2>
                  <p className="deal-card-desc">{plan.tagline}</p>
                  <span className="deal-card-link">See Deal <ChevronRight size={14} aria-hidden="true" /></span>
                </Link>
              );
            })}
          </div>
        )}

        <div className="results-meta-bar">
          <div className="results-count">
            Showing <strong>{results.length === 0 ? 0 : startIdx + 1}–{Math.min(startIdx + PER_PAGE, results.length)}</strong> of{" "}
            <strong data-results-total>{results.length}</strong> plans
            {state.category !== "all" ? ` in ${CATEGORY_META[state.category].plural}` : ""}
          </div>
          <div>Page {currentPage} of {totalPages}</div>
        </div>

        {pagePlans.length === 0 ? (
          <div className="spotlight-banner" style={{ justifyContent: "center", textAlign: "center" }}>
            <div className="spotlight-copy">
              <Sparkles size={24} color="var(--accent)" style={{ margin: "0 auto 8px" }} />
              <h3>No plans match those exact filters</h3>
              <p>Try widening your budget or resetting one of the feature toggles.</p>
              <div style={{ marginTop: 14 }}>
                <button type="button" className="btn btn-primary" onClick={resetAll}>Reset all filters</button>
              </div>
            </div>
          </div>
        ) : (
          <div className="plan-grid">
            {pagePlans.map((plan) => (
              <PlanCard key={plan.id} plan={plan} includeSst={state.includeSst} />
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <nav className="pagination" aria-label="Plan list pagination">
            <button
              type="button"
              className="page-btn"
              disabled={currentPage <= 1}
              onClick={() => update({ page: currentPage - 1 })}
            >
              <ChevronLeft size={15} aria-hidden="true" /> Previous
            </button>
            {visiblePages.map((item, idx) =>
              item === "ellipsis" ? (
                <span key={`e-${idx}`} style={{ padding: "0 6px", color: "var(--text-muted)" }}>…</span>
              ) : (
                <button
                  key={item}
                  type="button"
                  className={`page-btn${item === currentPage ? " is-current" : ""}`}
                  aria-current={item === currentPage ? "page" : undefined}
                  onClick={() => update({ page: item })}
                >
                  {item}
                </button>
              )
            )}
            <button
              type="button"
              className="page-btn"
              disabled={currentPage >= totalPages}
              onClick={() => update({ page: currentPage + 1 })}
            >
              Next <ChevronRight size={15} aria-hidden="true" />
            </button>
          </nav>
        )}
      </div>
    </div>
  );
}
