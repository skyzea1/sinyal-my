"use client";

import { useEffect, useMemo, useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check, Scale, Share2, Trash2, X } from "lucide-react";
import { PlanCard } from "./plan-card";
import { ProviderMark } from "./provider-mark";
import { useCompare } from "./compare-provider";
import { editorPicks } from "@/data/picks";
import { catalog, effectivePrice, getNetwork, getPlanById, getProvider, hasPromo } from "@/lib/catalog";
import { parseCompareParam } from "@/lib/compare";
import { formatContract, formatRM, formatSpeed } from "@/lib/format";
import { absoluteUrl } from "@/lib/site";
import { CATEGORY_META, type Plan } from "@/lib/types";

const validIds = new Set(catalog.plans.map((plan) => plan.id));

interface CompareRow {
  label: string;
  render: (plan: Plan) => ReactNode;
}

interface CompareGroup {
  title: string;
  rows: CompareRow[];
}

function YesCell({ children }: { children: ReactNode }) {
  return <span className="compare-yes"><Check size={14} strokeWidth={2.7} aria-hidden="true" /> {children}</span>;
}

function muted(text: string) {
  return <span className="cell-muted">{text}</span>;
}

export function CompareClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const idsParam = searchParams.get("ids") ?? "";
  const { items, remove, clear, replace } = useCompare();
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");
  const [mounted, setMounted] = useState(false);

  // Render the same empty state as the prerendered HTML on first paint, then read
  // shared comparison IDs after mount. This keeps shared links hydration-safe.
  useEffect(() => {
    setMounted(true);
  }, []);

  const urlIds = useMemo(() => (mounted ? parseCompareParam(idsParam, validIds) : []), [idsParam, mounted]);

  useEffect(() => {
    if (mounted && urlIds.length > 0) replace(urlIds);
  }, [mounted, urlIds, replace]);

  const ids = urlIds.length > 0 ? urlIds : items;
  const plans = ids.map((id) => getPlanById(id)).filter((plan): plan is Plan => Boolean(plan));

  const suggestions = useMemo(() => {
    const picked = editorPicks.map((pick) => getPlanById(pick.planId)).filter((plan): plan is Plan => Boolean(plan)).slice(0, 3);
    if (picked.length > 0) return picked;
    return catalog.plans.filter((plan) => plan.featured).slice(0, 3);
  }, []);

  const handleRemove = (id: string) => {
    const next = ids.filter((item) => item !== id);
    remove(id);
    if (urlIds.length > 0) {
      router.replace(next.length ? `/compare/?ids=${next.join(",")}` : "/compare/", { scroll: false });
    }
  };

  const handleClear = () => {
    clear();
    setCopyStatus("idle");
    if (urlIds.length > 0) router.replace("/compare/", { scroll: false });
  };

  const handleShare = async () => {
    const shareUrl = absoluteUrl(`/compare/?ids=${ids.join(",")}`);
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
  };

  const hasFibre = plans.some((plan) => plan.category === "fibre");

  const groups: CompareGroup[] = [
    {
      title: "The basics",
      rows: [
        { label: "Provider", render: (plan) => getProvider(plan.providerId)?.name ?? "—" },
        { label: "Network", render: (plan) => getNetwork(plan.networkId)?.name ?? "—" },
        { label: "Plan type", render: (plan) => CATEGORY_META[plan.category].plural },
        {
          label: "Monthly price",
          render: (plan) => (
            <span>
              <strong>{formatRM(effectivePrice(plan))}</strong> /month
              {hasPromo(plan) && <><br /><span className="cell-muted">Standard {formatRM(plan.price)}</span></>}
            </span>
          ),
        },
        { label: "Contract", render: (plan) => formatContract(plan.contractMonths) },
        { label: "Price notes", render: (plan) => plan.priceNote ? <span>{plan.priceNote}</span> : muted("Standard listed price") },
      ],
    },
    {
      title: "Data & connections",
      rows: [
        { label: planLabel(hasFibre), render: (plan) => plan.category === "fibre" ? plan.dataSummary : plan.dataSummary },
        ...(hasFibre ? [{
          label: "Fibre speed",
          render: (plan: Plan) => plan.category === "fibre"
            ? <span><strong>{formatSpeed(plan.downloadMbps)}</strong> down / {plan.uploadMbps ? `${formatSpeed(plan.uploadMbps)} up` : "upload not published"}</span>
            : muted("Not a fibre plan"),
        }] : []),
        { label: "Hotspot / Wi-Fi", render: (plan) => plan.hotspotSummary },
        {
          label: "5G access",
          render: (plan) => plan.category === "fibre"
            ? muted("Not applicable")
            : plan.is5g ? <YesCell>5G plan</YesCell> : muted("Not stated"),
        },
        { label: "Calls", render: (plan) => plan.callsSummary },
        { label: "Roaming", render: (plan) => plan.roamingSummary },
      ],
    },
    {
      title: "Extras & fine print",
      rows: [
        { label: "Included perks", render: (plan) => plan.perks.length ? plan.perks.join(" · ") : muted("None listed") },
        { label: "Best for", render: (plan) => plan.bestFor.length ? plan.bestFor.join(", ") : muted("—") },
        { label: "Notes", render: (plan) => plan.notes ? <span>{plan.notes}</span> : muted("—") },
        {
          label: "Source",
          render: (plan) => (
            <a className="inline-link" href={plan.sourceUrl} target="_blank" rel="noopener noreferrer" style={{ fontSize: "0.8rem" }}>
              View provider page <ArrowUpRight size={12} aria-hidden="true" style={{ display: "inline", verticalAlign: "-1px" }} />
            </a>
          ),
        },
      ],
    },
  ];

  return (
    <div className="compare-page-body">
      <div className="container">
        {plans.length === 0 ? (
          <>
            <div className="compare-empty">
              <span className="empty-icon"><Scale size={30} aria-hidden="true" /></span>
              <h2>Pick two or three plans to see them side by side.</h2>
              <p>Add plans from the explorer or start with one of our editors’ picks below. Your shortlist stays in this browser, and shared links carry the plans with them.</p>
              <div className="not-found-actions">
                <Link href="/plans/" className="btn btn-primary">Browse all plans <ArrowRight size={16} aria-hidden="true" /></Link>
                <Link href="/plans/?category=fibre" className="btn btn-outline">Explore fibre plans</Link>
              </div>
            </div>
            {suggestions.length > 0 && (
              <section className="compare-suggestions" aria-labelledby="compare-suggestions-title">
                <div className="section-head">
                  <div className="head-copy"><span className="eyebrow">Good places to start</span><h2 id="compare-suggestions-title">Editors’ picks</h2></div>
                </div>
                <div className="plan-grid">{suggestions.map((plan) => <PlanCard key={plan.id} plan={plan} />)}</div>
              </section>
            )}
          </>
        ) : (
          <>
            <div className="compare-page-actions">
              <p className="results-count"><strong>{plans.length}</strong> {plans.length === 1 ? "plan" : "plans"} in this comparison{plans.length < 3 ? ` · add ${3 - plans.length === 1 ? "one more" : `${3 - plans.length} more`} to see a fuller picture` : ""}</p>
              <div className="not-found-actions" style={{ justifyContent: "flex-start" }}>
                <Link href="/plans/" className="btn btn-outline btn-sm">Add another plan</Link>
                <button type="button" className="btn btn-outline btn-sm" onClick={handleShare}>{copyStatus === "copied" ? <Check size={15} aria-hidden="true" /> : <Share2 size={15} aria-hidden="true" />} {copyStatus === "copied" ? "Link copied" : "Share comparison"}</button>
                <button type="button" className="btn btn-ghost btn-sm" onClick={handleClear}><Trash2 size={14} aria-hidden="true" /> Clear all</button>
              </div>
            </div>
            <span className="sr-only" role="status" aria-live="polite">{copyStatus === "copied" ? "Comparison link copied to clipboard" : copyStatus === "error" ? "Could not copy link; use the address bar instead" : ""}</span>
            <div className="compare-shell" style={{ marginTop: 14 }}>
              <div className="compare-scroll">
                <table className="compare-table" style={{ "--cols": plans.length } as CSSProperties}>
                  <caption className="sr-only">Side-by-side comparison of {plans.map((plan) => plan.name).join(", ")}</caption>
                  <thead>
                    <tr>
                      <th className="label-col" scope="col">Plan details</th>
                      {plans.map((plan) => {
                        const provider = getProvider(plan.providerId);
                        return (
                          <th className="plan-col" key={plan.id} scope="col">
                            <div className="compare-head-plan">
                              <div className="compare-head-provider">
                                {provider && <ProviderMark provider={provider} size="xs" />}
                                <span>{provider?.name}</span>
                              </div>
                              <Link href={`/plans/${plan.id}/`} className="compare-head-name">{plan.name}</Link>
                              <div className="compare-head-price"><strong>{formatRM(effectivePrice(plan))}</strong><span>/month</span>{hasPromo(plan) && <span>was {formatRM(plan.price)}</span>}</div>
                              <div className="compare-head-actions">
                                <Link href={`/plans/${plan.id}/`} className="btn btn-primary">View details</Link>
                                <button type="button" className="compare-remove" onClick={() => handleRemove(plan.id)} aria-label={`Remove ${plan.name} from comparison`}><X size={12} aria-hidden="true" /> Remove</button>
                              </div>
                            </div>
                          </th>
                        );
                      })}
                    </tr>
                  </thead>
                  <tbody>
                    {groups.map((group) => (
                      <FragmentGroup key={group.title} group={group} plans={plans} />
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <p className="compare-note"><Scale size={14} aria-hidden="true" /><span>Comparisons use the same normalized fields across every plan. “Not stated” means the provider page we reviewed did not confirm the detail — it does not necessarily mean the feature is unavailable. Always check the provider’s terms.</span></p>
          </>
        )}
      </div>
    </div>
  );
}

function planLabel(hasFibre: boolean) {
  return hasFibre ? "Data allowance" : "Data";
}

function FragmentGroup({ group, plans }: { group: CompareGroup; plans: Plan[] }) {
  return (
    <>
      <tr className="group-row">
        <th colSpan={plans.length + 1} scope="colgroup">{group.title}</th>
      </tr>
      {group.rows.map((row) => (
        <tr key={row.label}>
          <th className="label-col" scope="row">{row.label}</th>
          {plans.map((plan) => <td key={plan.id}>{row.render(plan)}</td>)}
        </tr>
      ))}
    </>
  );
}
