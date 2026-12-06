# Community rankings — contract and rules

Canonical documentation (English). Portuguese version: [`rankings.pt-br.md`](rankings.pt-br.md).

Original scope: issue **#38**. Remaining gaps were split into **#66–#74**; this document
describes the behaviour that is actually implemented, not the plan.

## Categories

Three independent rankings. They never mix — a content belongs to exactly one.

| Kind | Meaning | Songs | Votes |
|---|---|---|---|
| `technical_analysis` | vocal/production analysis of a cover or performance | 0–4 | 1–5 stars |
| `remix` | remixed version of a MAPHRA song | 0–3 | 1–5 stars |
| `mashup` | one video that combines two or more songs/parts | 0–6 (optional) | 1–5 stars |

`SONG_LIMITS` in `server/rankings.ts` is the single source of truth for those ranges.

**A content is always a single video.** Songs are optional metadata: a mashup may reference
several songs, but nothing is required to submit — the video is the entry.

## Content model

Each entry carries: `title`, `author`, `url`, `canonicalUrl`, `platform`, `externalId`,
`description`, `credits`, `thumbnail`, `songs[]` (`songKey` is the first song, kept for
backward compatibility), `status`, `createdAt`, `updatedAt`, `deletedAt`, and the live
rating aggregate (`reviews`, `average`, `hasConsensus`, `myStars`, `isMine`).

Limits: title 3–140, author 1–60, description 20–1000 when present (empty is accepted so
the legacy site form keeps working), credits ≤ 300, thumbnail ≤ 600 and **https only**,
url ≤ 300.

## URL normalisation and duplicates

Every link is reduced to a canonical form plus an external id:

| Platform | Accepted | Canonical |
|---|---|---|
| YouTube | `youtu.be/<id>`, `watch?v=`, `/shorts/`, `/embed/`, `/live/` | `https://www.youtube.com/watch?v=<id>` |
| TikTok | `/@user/video/<id>` | `https://www.tiktok.com/@user/video/<id>` |
| Instagram | `/reel/`, `/reels/`, `/p/`, `/tv/<id>` | `https://www.instagram.com/<tipo>/<id>` |
| X | `x.com`/`twitter.com/<user>/status/<id>` | `https://x.com/<user>/status/<id>` |
| Spotify | `/track/`, `/album/`, `/episode/<id>` | `https://open.spotify.com/<tipo>/<id>` |
| Vimeo | numeric id | `https://vimeo.com/<id>` |
| SoundCloud, Bandcamp | path only | host + path, query/hash dropped |
| anything else | `other` | host + path, query/hash dropped |

Duplication is decided inside one category: by `(kind, platform, externalId)` when an id
exists, otherwise by `(kind, canonicalUrl)`. So `youtu.be/x`, `watch?v=x&t=30` and
`/shorts/x` are the **same** content and the second submission fails with `duplicate`.

The **same link may exist in different categories** — one video can be the object of both a
technical analysis and a remix. That is intentional and allowed.

## Lifecycle

| Action | Who | Route | Effect |
|---|---|---|---|
| detail | anyone | `GET /api/rankings/content/:id` | 404 when hidden or deleted |
| edit | author only | `PATCH /api/rankings/content/:id` | keeps ratings, kind immutable |
| soft delete | author only | `DELETE /api/rankings/content/:id` | `deletedAt` set, ratings preserved |
| restore own | author only | `POST /api/rankings/content/:id/restore` | back to public |
| hide / restore | admin | `POST /api/admin/rankings/moderate` | `{ id, action, reason }` |
| moderation list | admin | `GET /api/admin/rankings?status=published\|hidden\|deleted` | includes unavailable |
| audit trail | admin | `GET /api/admin/rankings/events` | actor, action, reason, content, date |
| my submissions | author | `GET /api/rankings/mine` | includes hidden and deleted |

Editing a deleted entry is refused (`409`) until it is restored.

## Query, pagination and ordering

`GET /api/rankings/:kind?song=&q=&limit=&offset=&visitorId=` returns
`{ top, total, limit, offset, hasMore }`. `top` keeps its name for the existing client.

* `song` matches **any** song linked to the content (junction table), not only the primary.
* `q` searches title, author, description, platform and song keys.
* Ordering is `average DESC, reviews DESC, created_at ASC, id ASC` — deterministic, so
  pagination never reshuffles the official Top 10. The public Top 10 is `offset=0`.
* Hidden (`status='hidden'`) and deleted (`deleted_at IS NOT NULL`) rows are filtered in SQL
  for every public route; they never leak into lists, detail, ratings or the search index.

## Ratings and identity

* One active rating per identity and content — re-rating updates it (`PRIMARY KEY
  (content_id, who)`), so the count never inflates.
* Self-rating is blocked **on the server** (`403`), for both `u:` and `v:` identities.
* Identity strength: `u:<id>` (session) is strong, `v:<visitorId>` (browser) is weak. The
  browser id is only a duplicate deterrent — it is not proof of identity, and moderation
  must not treat it as such. `identityStrength()` exposes this to callers.
* Submissions are limited to `SUBMIT_LIMIT_PER_HOUR` (5) per identity per hour.
* Fewer than `MIN_CONSENSUS` (3) ratings is reported as "few ratings"; the server sets
  `hasConsensus`, the client must not claim consensus on its own.

## Errors

Every ranking error answers `{ error, code }` with a stable code:
`validation`, `identity_required`, `not_found`, `duplicate`, `rate_limit`, `forbidden`,
`invalid_rating`, `payload_too_large` — mapped from HTTP 400/401/403/404/409/413/429.

## Discovery

Public content is indexed for the universal search at build time
(`scripts/lib/rankings-search.mjs`). Entries point to
`rankings.html?kind=<kind>&id=<id>&song=<primary>`, which opens the right tab, filters by the
song and highlights the item. Hidden and deleted rows are excluded by the SQL, so they can
never be published. Without a database (clean clone or CI) the index simply has no ranking
items — the build never fails.

## Not included

Rankings give **no MaphraGrowthz points** and do not change YouTube view counts. Position and
stars are read-only signals; any reward rule needs a separate, approved requirement.

## Commands and results

```
npm run build:api         # tsc — clean
npm test                  # 182/182 API tests (24 in tests/rankings.test.mjs)
cd web && npx tsc --noEmit    # clean
npm run build             # site generated, search index written (1809 items)
```

Checks actually run against a real API + generated site:

* deep link `rankings.html?kind=remix&id=<id>&song=doomed` → Remix tab active, song filter set
  to `doomed`, two cards listed and the requested one highlighted;
* mobile 390×844 → no horizontal overflow and all three tabs visible;
* index extraction with a seeded database → 3 public items, hidden and deleted absent.

The React page (`/app/rankings/`) is covered by #69, #70 and #73; this change keeps the API
contract it consumes backward compatible (`top`, `songKey`, `myStars` unchanged).
