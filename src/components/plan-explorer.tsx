"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronDown, ChevronLeft, ChevronRight, Info, RotateCcw, Search, SearchX, X } from "lucide-react";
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
const PAGE_SIZE = 12;
const providerIds = new Set(catalog.providers.map((provider) => provider.id));
const pickOrder = editorPicks.map((pick) => pick.planId);
const BUDGET_OPTIONS = Array.from(new Set([20, 30, 50, 80, 120, 200, PRICE_CEIL])).filter((value) => value <= PRICE_CEIL).sort((a, b) => a - b);

interface ExplorerState {
  q: string;
  category: Category | "all";
  provider: string;
  maxPrice: number;
  contract: ContractFilter;
  feature: FeatureKey | "any";
  sort: SortKey;
  page: number;
}

const DEFAULT_STATE: ExplorerState = {
  q: "",
  category: "all",
  provider: "all",
  maxPrice: PRICE_CEIL,
  contract: "any",
  feature: "any",
  sort: "recommended",
  page: 1,
};

function parseExplorerState(params: URLSearchParams): ExplorerState {
  const rawMax = Number.parseInt(params.get("max") ?? "", 10);
  const maxPrice = Number.isFinite(rawMax) ? Math.min(PRICE_CEIL, Math.max(10, rawMax)) : PRICE_CEIL;
  const rawProvider = params.get("provider") ?? params.get("providers")?.split(",")[0] ?? "all";
  const rawFeature = params.get("feature") ?? params.get("features")?.split(",")[0] ?? "any";
  const rawPage = Number.parseInt(params.get("page") ?? "1", 10);
  return {
    q: params.get("q") ?? "",
    category: parseCategory(params.get("category")),
    provider: providerIds.has(rawProvider) ? rawProvider : "all",
    maxPrice,
    contract: parseContract(params.get("contract")),
    feature: FEATURE_FILTERS.some((item) => item.key === rawFeature) ? (rawFeature as FeatureKey) : "any",
    sort: parseSort(params.get("sort")),
    page: Number.isFinite(rawPage) && rawPage > 0 ? rawPage : 1,
  };
}

function buildQuery(state: ExplorerState): string {
  const params = new URLSearchParams();
  if (state.q.trim()) params.set("q", state.q.trim());
  if (state.category !== "all") params.set("category", state.category);
  if (state.provider !== "all") params.set("providers", state.provider);
  if (state.maxPrice < PRICE_CEIL) params.set("max", String(state.maxPrice));
  if (state.contract !== "any") params.set("contract", state.contract);
  if (state.feature !== "any") params.set("features", state.feature);
  if (state.sort !== "recommended") params.set("sort", state.sort);
  if (state.page > 1) params.set("page", String(state.page));
  return params.toString();
}

const providerOptions = catalog.providers
  .map((provider) => ({ provider, count: catalog.plans.filter((plan) => plan.providerId === provider.id).length }))
  .filter((item) => item.count > 0)
  .sort((a, b) => b.count - a.count || a.provider.name.localeCompare(b.provider.name));

const categoryCounts = Object.fromEntries(
  CATEGORIES.map((category) => [category, catalog.plans.filter((plan) => plan.category === category).length]),
) as Record<Category, number>;

function getPageItems(current: number, total: number): (number | "ellipsis")[] {
  if (total <= 7) return Array.from({ length: total }, (_, index) => index + 1);
  const items: (number | "ellipsis")[] = [1];
  if (current > 3) items.push("ellipsis");
  for (let page = Math.max(2, current - 1); page <= Math.min(total - 1, current + 1); page += 1) items.push(page);
  if (current < total - 2) items.push("ellipsis");
  items.push(total);
  return items;
}

export function PlanExplorer() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const spString = searchParams.toString();
  const [state, setState] = useState<ExplorerState>(() => ({ ...DEFAULT_STATE }));
  const [ready, setReady] = useState(false);
  const lastWrittenRef = useRef<string | null>(null);
  const syncingRef = useRef(false);

  useEffect(() => {
    if (lastWrittenRef.current === spString) return;
    lastWrittenRef.current = spString;
    syncingRef.current = true;
    setState(parseExplorerState(new URLSearchParams(spString)));
    setReady(true);
  }, [spString]);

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
    providers: state.provider === "all" ? [] : [state.provider],
    maxPrice: state.maxPrice >= PRICE_CEIL ? null : state.maxPrice,
    contract: state.contract,
    features: state.feature === "any" ? [] : [state.feature],
    sort: state.sort,
    recommendedOrder: pickOrder,
  }), [state]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(state.page, totalPages);
  const pagePlans = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);
  const start = filtered.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1;
  const end = Math.min(filtered.length, safePage * PAGE_SIZE);
  const budgetChoices = BUDGET_OPTIONS.includes(state.maxPrice) || state.maxPrice >= PRICE_CEIL ? BUDGET_OPTIONS : [...BUDGET_OPTIONS, state.maxPrice].sort((a, b) => a - b);

  const update = (patch: Partial<ExplorerState>) => setState((current) => ({
    ...current,
    ...patch,
    ...(patch.page === undefined ? { page: 1 } : {}),
  }));
  const reset = () => setState({ ...DEFAULT_STATE });
  const goToPage = (page: number) => {
    setState((current) => ({ ...current, page }));
    if (typeof window !== "undefined") window.requestAnimationFrame(() => document.getElementById("explorer-results")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  const activeChips: { key: string; label: string; remove: () => void }[] = [];
  if (state.q.trim()) activeChips.push({ key: "q", label: `“${state.q.trim()}”`, remove: () => update({ q: "" }) });
  if (state.category !== "all") activeChips.push({ key: "category", label: CATEGORY_META[state.category].plural, remove: () => update({ category: "all" }) });
  if (state.provider !== "all") {
    const provider = catalog.providers.find((item) => item.id === state.provider);
    if (provider) activeChips.push({ key: "provider", label: provider.name, remove: () => update({ provider: "all" }) });
  }
  if (state.maxPrice < PRICE_CEIL) activeChips.push({ key: "max", label: `Up to ${formatRM(state.maxPrice)}/mo`, remove: () => update({ maxPrice: PRICE_CEIL }) });
  if (state.contract !== "any") activeChips.push({ key: "contract", label: state.contract === "no-contract" ? "No lock-in" : "With contract", remove: () => update({ contract: "any" }) });
  if (state.feature !== "any") {
    const feature = FEATURE_FILTERS.find((item) => item.key === state.feature);
    if (feature) activeChips.push({ key: "feature", label: feature.label, remove: () => update({ feature: "any" }) });
  }

  const tabs: { key: Category | "all"; label: string; count: number }[] = [
    { key: "all", label: "All Plans", count: catalog.plans.length },
    ...CATEGORIES.map((category) => ({ key: category, label: CATEGORY_META[category].label, count: categoryCounts[category] })),
  ];

  return (
    <>
      <div className="container explorer-toolbar">
        <div className="explorer-search-row">
          <div className="explorer-search">
            <Search size={18} aria-hidden="true" />
            <label htmlFor="plan-search" className="sr-only">Search plans</label>
            <input id="plan-search" type="search" placeholder="Search plans, providers, or features..." value={state.q} onChange={(event) => update({ q: event.target.value })} autoComplete="off" />
            {state.q && <button type="button" onClick={() => update({ q: "" })} aria-label="Clear search"><X size={14} aria-hidden="true" /></button>}
          </div>
          <span className="explorer-result-pill"><strong>{filtered.length}</strong> {filtered.length === 1 ? "plan" : "plans"} found</span>
        </div>

        <div className="category-tabs explorer-tabs" role="group" aria-label="Plan category">
          {tabs.map((tab) => (
            <button key={tab.key} type="button" className={`category-tab ${state.category === tab.key ? "is-active" : ""}`.trim()} aria-pressed={state.category === tab.key} onClick={() => update({ category: tab.key })}>
              {tab.label} <span className="tab-count">{tab.count}</span>
            </button>
          ))}
        </div>

        <div className="filter-pills" role="group" aria-label="Plan filters">
          <label className="filter-pill"><span>Provider</span><span className="select-wrap"><select aria-label="Provider" value={state.provider} onChange={(event) => update({ provider: event.target.value })}><option value="all">All providers</option>{providerOptions.map(({ provider, count }) => <option key={provider.id} value={provider.id}>{provider.name} ({count})</option>)}</select><ChevronDown size={13} aria-hidden="true" /></span></label>
          <label className="filter-pill"><span>Budget</span><span className="select-wrap"><select aria-label="Budget" value={state.maxPrice} onChange={(event) => update({ maxPrice: Number(event.target.value) })}>{budgetChoices.map((value) => <option key={value} value={value}>{value >= PRICE_CEIL ? "Any budget" : `Up to ${formatRM(value)}/mo`}</option>)}</select><ChevronDown size={13} aria-hidden="true" /></span></label>
          <label className="filter-pill"><span>Contract</span><span className="select-wrap"><select aria-label="Contract" value={state.contract} onChange={(event) => update({ contract: event.target.value as ContractFilter })}><option value="any">Any</option><option value="no-contract">No lock-in</option><option value="contract">With contract</option></select><ChevronDown size={13} aria-hidden="true" /></span></label>
          <label className="filter-pill"><span>Must-have</span><span className="select-wrap"><select aria-label="Must-have" value={state.feature} onChange={(event) => update({ feature: event.target.value as FeatureKey | "any" })}><option value="any">Any feature</option>{FEATURE_FILTERS.map((feature) => <option key={feature.key} value={feature.key}>{feature.label}</option>)}</select><ChevronDown size={13} aria-hidden="true" /></span></label>
          <label className="filter-pill"><span>Sort</span><span className="select-wrap"><select aria-label="Sort by" value={state.sort} onChange={(event) => update({ sort: event.target.value as SortKey })}>{SORT_OPTIONS.map((option) => <option key={option.key} value={option.key}>{option.label}</option>)}</select><ChevronDown size={13} aria-hidden="true" /></span></label>
          <button type="button" className="filter-reset filter-clear" onClick={reset}><RotateCcw size={13} aria-hidden="true" /> Reset</button>
        </div>

        {activeChips.length > 0 && (
          <div className="active-chips" aria-label="Active filters">
            {activeChips.map((chip) => (
              <span className="active-chip" key={chip.key}>{chip.label}<button type="button" onClick={chip.remove} aria-label={`Remove filter ${chip.label}`}><X size={11} aria-hidden="true" /></button></span>
            ))}
          </div>
        )}
      </div>

      <div className="container explorer-results" id="explorer-results">
        <div className="results-bar">
          <p className="results-count" role="status" aria-live="polite">Showing <strong>{start}-{end}</strong> of <strong data-results-total>{filtered.length}</strong> plans{state.category !== "all" ? ` in ${CATEGORY_META[state.category].plural}` : " across mobile and home internet"}</p>
          <span className="results-page-label">Page {safePage} of {totalPages}</span>
        </div>

        {pagePlans.length > 0 ? (
          <div className="plan-grid plan-grid-4">{pagePlans.map((plan) => <PlanCard key={plan.id} plan={plan} />)}</div>
        ) : (
          <div className="empty-state">
            <span className="empty-icon"><SearchX size={25} aria-hidden="true" /></span>
            <h3>No plans match those filters.</h3>
            <p>Try widening your budget, changing a must-have, or resetting the search. The right plan might be hiding behind one filter.</p>
            <button type="button" className="btn btn-blue" onClick={reset}><RotateCcw size={15} aria-hidden="true" /> Reset all filters</button>
          </div>
        )}

        {totalPages > 1 && (
          <nav className="pagination" aria-label="Plan pages">
            <button type="button" className="page-btn page-arrow" onClick={() => goToPage(safePage - 1)} disabled={safePage === 1} aria-label="Previous page"><ChevronLeft size={16} aria-hidden="true" /> Prev</button>
            {getPageItems(safePage, totalPages).map((item, index) => item === "ellipsis" ? <span className="page-ellipsis" key={`ellipsis-${index}`}>…</span> : <button key={item} type="button" className={`page-btn ${item === safePage ? "is-active" : ""}`.trim()} aria-label={`Page ${item}`} aria-current={item === safePage ? "page" : undefined} onClick={() => goToPage(item)}>{item}</button>)}
            <button type="button" className="page-btn page-arrow" onClick={() => goToPage(safePage + 1)} disabled={safePage === totalPages} aria-label="Next page">Next <ChevronRight size={16} aria-hidden="true" /></button>
          </nav>
        )}

        <p className="results-note"><Info size={14} aria-hidden="true" /><span>Prices are in Malaysian ringgit (RM) per month. Promotional prices are shown where a provider lists them; standard prices and terms can change. Always confirm on the provider’s site.</span></p>
      </div>
    </>
  );
}
