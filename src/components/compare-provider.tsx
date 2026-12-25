"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { addCompareId, parseCompareParam, removeCompareId } from "@/lib/compare";
import { catalog, getPlanById } from "@/lib/catalog";

const STORAGE_KEY = "sinyal-compare-v1";
const validIds = new Set(catalog.plans.map((plan) => plan.id));

interface CompareContextValue {
  items: string[];
  hydrated: boolean;
  notice: string | null;
  toggle: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
  replace: (ids: string[]) => void;
  isSelected: (id: string) => boolean;
}

const CompareContext = createContext<CompareContextValue | null>(null);

export function CompareProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const noticeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showNotice = useCallback((message: string) => {
    setNotice(message);
    if (noticeTimer.current) clearTimeout(noticeTimer.current);
    noticeTimer.current = setTimeout(() => setNotice(null), 2800);
  }, []);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const ids = parsed.filter((value): value is string => typeof value === "string");
          setItems(parseCompareParam(ids.join(","), validIds));
        }
      }
    } catch {
      // Storage can be unavailable in private browsing; the tray still works in memory.
    }
    setHydrated(true);
    return () => {
      if (noticeTimer.current) clearTimeout(noticeTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore write failures; comparison remains available for this page view.
    }
  }, [items, hydrated]);

  const toggle = useCallback((id: string) => {
    const result = addCompareId(items, id);
    if (!result.added) {
      showNotice(result.reason === "full" ? "You can compare up to 3 plans at once." : "That plan is already in your comparison.");
      return;
    }
    setItems(result.ids);
    const plan = getPlanById(id);
    showNotice(`${plan?.name ?? "Plan"} added to compare.`);
  }, [items, showNotice]);

  const remove = useCallback((id: string) => {
    setItems((current) => removeCompareId(current, id));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const replace = useCallback((ids: string[]) => {
    setItems(parseCompareParam(ids.join(","), validIds));
  }, []);

  const value = useMemo<CompareContextValue>(() => ({
    items,
    hydrated,
    notice,
    toggle,
    remove,
    clear,
    replace,
    isSelected: (id: string) => items.includes(id),
  }), [items, hydrated, notice, toggle, remove, clear, replace]);

  return <CompareContext.Provider value={value}>{children}</CompareContext.Provider>;
}

export function useCompare(): CompareContextValue {
  const context = useContext(CompareContext);
  if (!context) throw new Error("useCompare must be used inside CompareProvider");
  return context;
}
