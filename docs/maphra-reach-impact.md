# MAPHRA Reach Impact

Tracked by [issue #31](https://github.com/suissa/maphrasquad-fan.club/issues/31).

## Purpose

Measure whether the fan community is making official and community content easier to discover and whether visitors follow links to the band's original platforms. This is an operational measurement layer, not a claim that the platform controls or owns social-platform reach.

## What is measured

| Metric | Definition | What it does not prove |
|---|---|---|
| Page views | Recorded first-party `pageview` events | Unique people, attention or social-platform impressions |
| Unique visitors | Distinct first-party browser visitor IDs in the selected period | Cross-device identity or total audience |
| Outbound clicks | Recorded clicks on links leaving the fan site | Successful page load, watch, follow or conversion |
| Destination | Sanitized destination origin and path | The visitor's activity after leaving the site |
| Source | UTM source or referrer host supplied by the browser | Causal attribution or complete campaign attribution |
| Event volume | Count of recorded events by type and day | Quality or business impact without interpretation |

## API and access

The authenticated admin endpoint is:

`GET /api/admin/reach?days=30`

The `days` parameter is clamped to 1–365. The endpoint returns aggregate totals, event types, daily counts, top outbound destinations, source labels and methodology notes. It does not return visitor IDs, names, email addresses or profile data.

## Privacy and integrity

- Outbound destination query strings and fragments are removed before storage.
- The tracker stores a platform classification and source page for external clicks.
- The API is protected by the existing administrator session and role check.
- Aggregation happens server-side and emits counts only.
- UTM/referrer labels are treated as untrusted context and not as proof of causation.

## Relationship with MaphraGrowthz

Reach metrics never award MaphraGrowthz points. A page view, impression, play, follower count or outbound click is an impact signal only. MaphraGrowthz remains a separate, auditable ledger for validated community contributions.

## Current limitations and next work

This first slice measures on-site discovery and exits to external platforms. It does not yet ingest Instagram, YouTube or TikTok impressions, watch time, unique viewers, follower deltas or conversion events. Those metrics require authorized platform analytics APIs and must be reported with their own definitions and freshness timestamps.

Next increments should add:
1. trend comparisons against a documented baseline;
2. content-level campaign identifiers and stable UTM conventions;
3. authorized platform analytics imports, where account permissions permit;
4. evidence-backed attribution with explicit uncertainty and no unsupported causal claims.
