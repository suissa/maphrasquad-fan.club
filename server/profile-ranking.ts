export interface RankingRow {
  user_id: string;
  cover_id: string;
  position: number;
}

/** Accepts only a complete permutation of the current cover catalog. */
export function normalizeCompleteRanking(order: unknown, coverIds: string[]): string[] | null {
  if (!Array.isArray(order) || order.length !== coverIds.length) return null;
  const normalized = order.map((value) => String(value));
  const allowed = new Set(coverIds);
  const unique = new Set(normalized);
  if (unique.size !== normalized.length || unique.size !== allowed.size) return null;
  if (normalized.some((id) => !allowed.has(id))) return null;
  return normalized;
}

/** Counts other accounts whose ordered top three exactly match the target. */
export function countMatchingTopThree(target: string[], rows: RankingRow[], excludedUserId: string): number {
  if (target.length !== 3) return 0;
  const grouped = new Map<string, RankingRow[]>();
  rows.forEach((row) => {
    if (row.position < 1 || row.position > 3 || row.user_id === excludedUserId) return;
    const list = grouped.get(row.user_id) || [];
    list.push(row);
    grouped.set(row.user_id, list);
  });
  const signature = target.join('|');
  let count = 0;
  grouped.forEach((list) => {
    list.sort((a, b) => a.position - b.position);
    if (list.length === 3 && list[0].position === 1 && list[1].position === 2 &&
      list[2].position === 3 && list.map((row) => row.cover_id).join('|') === signature) count += 1;
  });
  return count;
}
