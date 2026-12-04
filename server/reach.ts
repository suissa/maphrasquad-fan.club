import type Database from 'better-sqlite3';

type EventRow = {
  ts: string; visitor_id: string | null; type: string;
  page: string | null; target: string | null; meta: string | null;
};

function parseMeta(raw: string | null): Record<string, unknown> {
  if (!raw) return {};
  try {
    const value = JSON.parse(raw);
    return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  } catch { return {}; }
}

export function getReachMetrics(db: Database.Database, days = 30) {
  const period = Math.max(1, Math.min(365, Math.floor(Number(days) || 30)));
  const rows = db.prepare(`
    SELECT ts, visitor_id, type, page, target, meta
    FROM events
    WHERE ts >= datetime('now', ?)
    ORDER BY ts ASC
  `).all('-' + period + ' days') as EventRow[];

  const byType = new Map<string, number>();
  const byDay = new Map<string, number>();
  const outbound = new Map<string, number>();
  const sources = new Map<string, number>();
  const visitors = new Set<string>();
  for (const row of rows) {
    byType.set(row.type, (byType.get(row.type) || 0) + 1);
    const day = String(row.ts).slice(0, 10);
    byDay.set(day, (byDay.get(day) || 0) + 1);
    if (row.visitor_id) visitors.add(row.visitor_id);
    if (row.type === 'outbound_click' && row.target) {
      outbound.set(row.target, (outbound.get(row.target) || 0) + 1);
    }
    const meta = parseMeta(row.meta);
    const source = String(meta.utm_source || meta.referrer || meta.source || '').trim().slice(0, 80);
    if (source) sources.set(source, (sources.get(source) || 0) + 1);
  }

  const rank = (map: Map<string, number>) => [...map.entries()]
    .map(([key, count]) => ({ key, count }))
    .sort((a, b) => b.count - a.count || a.key.localeCompare(b.key));
  return {
    periodDays: period,
    generatedAt: new Date().toISOString(),
    totals: {
      events: rows.length,
      uniqueVisitors: visitors.size,
      outboundClicks: byType.get('outbound_click') || 0,
      pageViews: byType.get('pageview') || 0
    },
    byType: rank(byType),
    byDay: [...byDay.entries()].map(([day, count]) => ({ day, count })),
    outbound: rank(outbound).slice(0, 25),
    sources: rank(sources).slice(0, 25),
    methodology: {
      uniqueVisitors: 'Distinct first-party visitor IDs observed in the selected period; not equivalent to platform reach.',
      outboundClicks: 'Recorded outbound link clicks; not proof that the destination loaded or converted.',
      attribution: 'UTM/referrer labels are self-reported browser context and indicate association, not causation.'
    }
  };
}
