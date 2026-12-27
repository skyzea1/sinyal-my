"use client";

import { Check, PlusCircle } from "lucide-react";
import { useCompare } from "./compare-provider";

export function CompareButton({ planId, planName, variant = "card" }: { planId: string; planName: string; variant?: "card" | "primary" | "compact" }) {
  const { isSelected, toggle } = useCompare();
  const selected = isSelected(planId);
  return (
    <button
      type="button"
      className={`compare-toggle is-${variant}${selected ? " is-selected" : ""}`}
      onClick={() => toggle(planId)}
      aria-pressed={selected}
      aria-label={selected ? `Remove ${planName} from comparison` : `Add ${planName} to comparison`}
    >
      {selected ? <Check size={15} aria-hidden="true" /> : <PlusCircle size={15} aria-hidden="true" />}
      <span>{selected ? "In Comparison" : "Add to Comparison"}</span>
    </button>
  );
}
