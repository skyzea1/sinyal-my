"use client";

import { Check, Plus } from "lucide-react";
import { useCompare } from "./compare-provider";

export function CompareButton({ planId, planName, tone = "dark" }: { planId: string; planName: string; tone?: "dark" | "light" }) {
  const { isSelected, toggle } = useCompare();
  const selected = isSelected(planId);
  const base = tone === "dark" ? "btn btn-block" : "btn btn-outline btn-block";
  const look = selected
    ? tone === "dark" ? "btn-outline-light" : "btn-primary"
    : tone === "dark" ? "btn-lime" : "btn-primary";
  return (
    <button
      type="button"
      className={`${base} ${look}`}
      onClick={() => toggle(planId)}
      aria-pressed={selected}
      aria-label={selected ? `Added to Comparison: remove ${planName}` : `Add to Comparison: ${planName}`}
    >
      {selected ? <Check size={17} aria-hidden="true" /> : <Plus size={17} aria-hidden="true" />}
      {selected ? "Added to Comparison" : "Add to Comparison"}
    </button>
  );
}
