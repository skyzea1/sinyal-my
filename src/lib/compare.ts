export const MAX_COMPARE = 3;

export type AddCompareResult = {
  ids: string[];
  added: boolean;
  reason?: "duplicate" | "full";
};

export function addCompareId(ids: string[], id: string, max = MAX_COMPARE): AddCompareResult {
  if (ids.includes(id)) return { ids, added: false, reason: "duplicate" };
  if (ids.length >= max) return { ids, added: false, reason: "full" };
  return { ids: [...ids, id], added: true };
}

export function removeCompareId(ids: string[], id: string): string[] {
  return ids.filter((item) => item !== id);
}

export function parseCompareParam(value: string | null | undefined, validIds?: Set<string>): string[] {
  if (!value) return [];
  const seen = new Set<string>();
  const result: string[] = [];
  for (const raw of value.split(",")) {
    const id = raw.trim();
    if (!id || seen.has(id) || (validIds && !validIds.has(id))) continue;
    seen.add(id);
    result.push(id);
    if (result.length === MAX_COMPARE) break;
  }
  return result;
}
