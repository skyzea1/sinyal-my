"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Check, ChevronDown, Info, RotateCcw, Search, SearchX, SlidersHorizontal, X } from "lucide-react";
import { PlanCard } from "./plan-card";
import { editorPicks } from "@/data/picks";
import {
  catalog, effectivePrice, filterAndSortPlans, parseCategory, parseContract, parseFeatures, parseSort,
} from "@/lib/catalog";
import { formatRM } from "@/lib/format";
import {
  CATEGORIES, CATEGORY_META, FEATURE_FILTERS, SORT_OPTIONS,
  type Category, type ContractFilter, type FeatureKey, type SortKey,
} from "@/lib/types";

const PRICE_CEIL = Math.ceil(Math.max(...catalog.plans.map(effectivePrice)) / 10) * 10;
const PRICE_FLOOR = 10;
const providerIds = new Set(catalog.providers.map((provider) => provider.id));
const pickOrder = editorPicks.map((pick) => pick.planId);

interface ExplorerState {
  q: string;
  category: Category | "all";
  providers: string[];
  maxPrice: number;
  contract: ContractFilter;
  features: FeatureKey[];
  sort: SortKey;
}

const DEFAULT_STATE: ExplorerState = {
  q: "",
  category: "all",
  providers: [],
  maxPrice: PRICE_CEIL,
  contract: "any",
  features: [],
  sort: "recommended",
};

function parseExplorerState(params: URLSearchParams): ExplorerState {
  const rawMax = Number.parseInt(params.get("max") ?? "", 10);
  const maxPrice = Number.isFinite(rawMax) ? Math.min(PRICE_CEIL, Math.max(PRICE_FLOOR, rawMax)) : PRICE_CEIL;
  const providers = (params.get("providers") ?? "").split(",").filter((id) => providerIds.has(id));
  return {
    q: params.get("q") ?? "",
    category: parseCategory(params.get("category")),
    providers: [...new Set(providers)],
    maxPrice,
    contract: parseContract(params.get("contract")),
    features: parseFeatures(params.get("features")),
    sort: parseSort(params.get("sort")),
  };
}

function buildQuery(state: ExplorerState): string {
  const params = new URLSearchParams();
  if (state.q.trim()) params.set("q", state.q.trim());
  if (state.category !== "all") params.set("category", state.category);
  if (state.providers.length) params.set("providers", state.providers.join(","));
  if (state.maxPrice < PRICE_CEIL) params.set("max", String(state.maxPrice));
  if (state.contract !== "any") params.set("contract", state.contract);
  if (state.features.length) params.set("features", state.features.join(","));
  if (state.sort !== "recommended") params.set("sort", state.sort);
  return params.toString();
}

const providerOptions = catalog.providers
  .map((provider) => ({ provider, count: catalog.plans.filter((plan) => plan.providerId === provider.id).length }))
  .filter((item) => item.count > 0)
  .sort((a, b) => b.count - a.count || a.provider.name.localeCompare(b.provider.name));

const categoryCounts = Object.fromEntries(
  CATEGORIES.map((category) => [category, catalog.plans.filter((plan) => plan.category === category).length]),
) as Record<Category, number>;

export function PlanExplorer() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const spString = searchParams.toString();
  // Always start from the same defaults as the prerendered HTML, then apply the URL
  // after mount. This avoids React hydration mismatches on deep links such as
  // /plans/?category=fibre or /plans/?q=unlimited while keeping filters shareable.
  const [state, setState] = useState<ExplorerState>(() => ({ ...DEFAULT_STATE, providers: [], features: [] }));
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const lastWrittenRef = useRef<string | null>(null);
  const syncingRef = useRef(false);

  // Follow the URL on first load, browser back/forward and links that change the query.
  useEffect(() => {
    if (lastWrittenRef.current === spString) return;
    lastWrittenRef.current = spString;
    syncingRef.current = true;
    setState(parseExplorerState(new URLSearchParams(spString)));
    setReady(true);
  }, [spString]);

  // Keep filters shareable in the URL without adding history entries.
  useEffect(() => {
    if (!ready) return;
    if (syncingRef.current) {
      syncingRef.current = false;
      return;
    }
    const next = buildQuery(state);
    if (next === spString) {
      lastWrittenRef.current = next;
      return;
    }
    lastWrittenRef.current = next;
    router.replace(next ? `/plans/?${next}` : "/plans/", { scroll: false });
  }, [state, spString, router, ready]);

  const filtered = useMemo(() => filterAndSortPlans(catalog.plans, {
    q: state.q,
    category: state.category,
    providers: state.providers,
    maxPrice: state.maxPrice >= PRICE_CEIL ? null : state.maxPrice,
    contract: state.contract,
    features: state.features,
    sort: state.sort,
    recommendedOrder: pickOrder,
  }), [state]);

  const update = (patch: Partial<ExplorerState>) => setState((current) => ({ ...current, ...patch }));
  const reset = () => setState({ ...DEFAULT_STATE, providers: [], features: [] });
  const toggleProvider = (id: string) => setState((current) => ({
    ...current,
    providers: current.providers.includes(id) ? current.providers.filter((item) => item !== id) : [...current.providers, id],
  }));
  const toggleFeature = (key: FeatureKey) => setState((current) => ({
    ...current,
    features: current.features.includes(key) ? current.features.filter((item) => item !== key) : [...current.features, key],
  }));

  const activeChips: { key: string; label: string; remove: () => void }[] = [];
  if (state.q.trim()) activeChips.push({ key: "q", label: `“${state.q.trim()}”`, remove: () => update({ q: "" }) });
  if (state.category !== "all") activeChips.push({ key: "category", label: CATEGORY_META[state.category].plural, remove: () => update({ category: "all" }) });
  for (const id of state.providers) {
    const provider = catalog.providers.find((item) => item.id === id);
    if (provider) activeChips.push({ key: `provider-${id}`, label: provider.name, remove: () => toggleProvider(id) });
  }
  if (state.maxPrice < PRICE_CEIL) activeChips.push({ key: "max", label: `Up to ${formatRM(state.maxPrice)}/mo`, remove: () => update({ maxPrice: PRICE_CEIL }) });
  if (state.contract !== "any") activeChips.push({ key: "contract", label: state.contract === "no-contract" ? "No lock-in" : "With contract", remove: () => update({ contract: "any" }) });
  for (const key of state.features) {
    const feature = FEATURE_FILTERS.find((item) => item.key === key);
    if (feature) activeChips.push({ key: `feature-${key}`, label: feature.label, remove: () => toggleFeature(key) });
  }

  const tabs: { key: Category | "all"; label: string; count: number }[] = [
    { key: "all", label: "All plans", count: catalog.plans.length },
    ...CATEGORIES.map((category) => ({ key: category, label: CATEGORY_META[category].label, count: categoryCounts[category] })),
  ];

  return (
    <div className="container">
      <div className="category-tabs" role="group" aria-label="Plan category">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={`category-tab ${state.category === tab.key ? "is-active" : ""}`.trim()}
            aria-pressed={state.category === tab.key}
            onClick={() => update({ category: tab.key })}
          >
            {tab.label} <span className="tab-count">{tab.count}</span>
          </button>
        ))}
      </div>
      <div className="explorer-layout">
        <div className="filters-mobile-bar">
          <button type="button" className="filters-toggle" aria-expanded={filtersOpen} aria-controls="plan-filters" onClick={() => setFiltersOpen((value) => !value)}>
            <SlidersHorizontal size={16} aria-hidden="true" /> Filters
            {activeChips.length > 0 && <span className="filter-dot" aria-label={`${activeChips.length} active`} />}
          </button>
          <span className="results-count"><strong>{filtered.length}</strong> of {catalog.plans.length} plans</span>
        </div>

        <aside id="plan-filters" className={`filter-panel ${filtersOpen ? "is-open" : ""}`.trim()} aria-label="Filter plans">
          <div className="filter-head">
            <h2><SlidersHorizontal size={16} aria-hidden="true" /> Filters</h2>
            <button type="button" className="filter-clear" onClick={reset}>Clear all</button>
          </div>

          <div className="filter-group">
            <h3><label htmlFor="plan-search">Search plans</label></h3>
            <div className="filter-search">
              <Search size={15} aria-hidden="true" />
              <input id="plan-search" type="search" placeholder="Plan, provider or perk" value={state.q} onChange={(event) => update({ q: event.target.value })} autoComplete="off" />
              {state.q && <button type="button" onClick={() => update({ q: "" })} aria-label="Clear search"><X size={13} aria-hidden="true" /></button>}
            </div>
          </div>

          <div className="filter-group">
            <h3>Provider</h3>
            <div className="filter-options provider-options">
              {providerOptions.map(({ provider, count }) => (
                <label className="check-row" key={provider.id}>
                  <input type="checkbox" checked={state.providers.includes(provider.id)} onChange={() => toggleProvider(provider.id)} />
                  <span>{provider.name}</span>
                  <span className="count">{count}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <h3><label htmlFor="price-range">Monthly budget</label></h3>
            <div className="price-readout">
              <strong>{state.maxPrice >= PRICE_CEIL ? "Any budget" : `Up to ${formatRM(state.maxPrice)}`}</strong>
              <span>per month</span>
            </div>
            <input id="price-range" className="range-input" type="range" min={PRICE_FLOOR} max={PRICE_CEIL} step={5} value={state.maxPrice} aria-label="Maximum monthly price" onChange={(event) => update({ maxPrice: Number(event.target.value) })} />
            <div className="range-labels"><span>{formatRM(PRICE_FLOOR)}</span><span>{formatRM(PRICE_CEIL)}+</span></div>
          </div>

          <div className="filter-group">
            <h3>Contract</h3>
            <div className="segmented" role="group" aria-label="Contract preference">
              {([
                { key: "any", label: "Any" },
                { key: "no-contract", label: "No lock-in" },
                { key: "contract", label: "Contract" },
              ] as { key: ContractFilter; label: string }[]).map((option) => (
                <button key={option.key} type="button" className="segmented-option" aria-pressed={state.contract === option.key} onClick={() => update({ contract: option.key })}>{option.label}</button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <h3>Must-haves</h3>
            <div className="filter-options">
              {FEATURE_FILTERS.map((feature) => (
                <label className="check-row" key={feature.key} title={feature.help}>
                  <input type="checkbox" checked={state.features.includes(feature.key)} onChange={() => toggleFeature(feature.key)} />
                  <span>{feature.label}</span>
                </label>
              ))}
            </div>
          </div>

          <button type="button" className="btn btn-primary btn-block filters-done" onClick={() => setFiltersOpen(false)}>
            <Check size={16} aria-hidden="true" /> Show {filtered.length} {filtered.length === 1 ? "plan" : "plans"}
          </button>
        </aside>

        <div className="results-col">
          <div className="results-bar">
            <p className="results-count" role="status" aria-live="polite">Showing <strong>{filtered.length}</strong> {filtered.length === 1 ? "plan" : "plans"}{state.category !== "all" ? ` in ${CATEGORY_META[state.category].plural}` : " across mobile and home internet"}</p>
            <label className="sort-control" htmlFor="sort-plans">
              <span>Sort by</span>
              <span className="select-wrap">
                <select id="sort-plans" value={state.sort} onChange={(event) => update({ sort: event.target.value as SortKey })}>
                  {SORT_OPTIONS.map((option) => <option key={option.key} value={option.key}>{option.label}</option>)}
                </select>
                <ChevronDown size={14} aria-hidden="true" />
              </span>
            </label>
          </div>

          {activeChips.length > 0 && (
            <div className="active-chips" aria-label="Active filters">
              {activeChips.map((chip) => (
                <span className="active-chip" key={chip.key}>
                  {chip.label}
                  <button type="button" onClick={chip.remove} aria-label={`Remove filter ${chip.label}`}><X size={11} aria-hidden="true" /></button>
                </span>
              ))}
            </div>
          )}

          {filtered.length > 0 ? (
            <div className={`plan-grid ${filtered.length === 1 ? "is-single" : ""}`.trim()}>
              {filtered.map((plan) => <PlanCard key={plan.id} plan={plan} />)}
            </div>
          ) : (
            <div className="empty-state">
              <span className="empty-icon"><SearchX size={25} aria-hidden="true" /></span>
              <h3>No plans match those filters.</h3>
              <p>Try widening your budget, removing a must-have, or clearing the search. The perfect plan might be hiding behind one filter.</p>
              <button type="button" className="btn btn-primary" onClick={reset}><RotateCcw size={15} aria-hidden="true" /> Reset all filters</button>
            </div>
          )}

          <p className="results-note"><Info size={14} aria-hidden="true" /><span>Prices are in Malaysian ringgit (RM) per month. Promotional prices are shown where a provider lists them; standard prices and terms can change. Always confirm on the provider’s site.</span></p>
        </div>
      </div>
    </div>
  );
}
