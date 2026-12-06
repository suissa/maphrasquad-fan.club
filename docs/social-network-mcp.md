# MAPHRA Social Network MCP

## Purpose

The Social Network MCP exposes official MAPHRA content and account analytics to MCP-compatible clients. It is deliberately separated from MaphraGrowthz: external views, followers and engagement are measurement signals and never award community points.

## Data sources: real by default

The MCP reads the **real public channel** unless told otherwise:

| `SOCIAL_API_BASE_URL` | Where data comes from |
| --- | --- |
| not set (**default**) | `server/social-youtube.ts` — reads `youtube.com/@MaphraMusic` (about page + Atom feed). Real titles, dates, views and likes. No API key. |
| set | the normalized Social Network API at that base (`server/social-api-client.ts`). This is what the tests use, with `server/social-mock.ts` as the fixture server. |

What YouTube exposes **publicly** is returned as real numbers: subscribers, video count, total channel views, per-video views and likes, publication date. What it does **not** expose without the owner's authorization (reach, impressions, profile views, comments, shares) comes back as `null` with `metricsAvailability: "public"` — it is never estimated. Instagram and TikTok have no public reader here: they fail with `SEM_PROVEDOR_PUBLICO_<PLATFORM>` unless `SOCIAL_API_BASE_URL` is configured.

Numbers validated on 2026-12-06 against the channel itself:

| Metric | Channel page | MCP output |
| --- | --- | --- |
| Subscribers | 863 mil inscritos | `863000` (`subscribersLabel: "863 mil inscritos"`) |
| Videos | 10 vídeos | `10` |
| Total views | 116.357.934 visualizações | `116357934` |
| Doomed (r6L-GUOAhGo) | 41.497.856 no watch page | `41497414` no feed (o feed atrasa algumas horas) |

The feed carries the 10 most recent videos, so `publicProfile.period` aggregates at most those. The per-video view count can lag the watch page by a few hundred views.

## Daily snapshot: static JSON served by the API

The MCP is not the only consumer of the public channel data. A collector runs **once a day**, writes a static snapshot and the API serves it to the front:

| Piece | Where |
| --- | --- |
| Collector | `server/social-sync.ts` (`npm run sync:social`) |
| Snapshot | `social/youtube.json` (versioned; keep it out of `data/`, which is a Docker volume) |
| Scheduler | `scripts/sync-social.sh` via cron, `15 7 * * *` (log in `social/sync.log`, trimmed to 500 lines) |
| Endpoint | `GET /api/social/youtube` (alias `/api/social`) — `Cache-Control: public, max-age=1800, stale-while-revalidate=86400` |

Snapshot shape (`schemaVersion: "1.0.0"`):

```json
{
  "schemaVersion": "1.0.0",
  "generatedAt": "2026-12-06T05:30:05.972Z",
  "source": "youtube-public",
  "channel": { "handle": "@MaphraMusic", "displayName": "MAPHRA", "url": "https://www.youtube.com/@MaphraMusic", "subscribers": 863000, "subscribersLabel": "863 mil inscritos", "videos": 10, "totalViews": 116357934, "joinedLabel": "Inscreveu-se em 26 de abr. de 2024" },
  "totals": { "videos": 10, "views": 116481492, "likes": 2229113 },
  "period": { "since": "...", "until": "..." },
  "videos": [{ "id": "ILR4LQiLDE4", "title": "...", "url": "https://www.youtube.com/watch?v=ILR4LQiLDE4", "thumbnailUrl": "...", "publishedAt": "2026-11-30T04:11:08.000Z", "views": 2606800, "likes": 132404 }]
}
```

`totals` is the sum over the `videos` array (the front can recompute it and always match). `channel.totalViews` is the channel counter, which can be slightly lower than that sum because the feed updates before it.

The collector never invents data: if YouTube fails, it exits non-zero, keeps the previous snapshot on disk and the endpoint keeps serving it. Missing snapshot → `503` with a hint, never a fake empty payload.

```sh
npm run sync:social                     # coleta e grava social/youtube.json
npm run sync:social -- --days 30        # agregado de 30 dias
SOCIAL_SNAPSHOT=/tmp/s.json npm run sync:social   # outro destino
```

## Provider API references

The official provider payloads and endpoint shapes used by the content collectors are documented by the platforms themselves:

| Platform | Provider endpoint used by the collector | Official API documentation |
| --- | --- | --- |
| YouTube | `GET channels.list` and `GET playlistItems.list` | [YouTube Data API v3 - channels.list](https://developers.google.com/youtube/data/reference/rest/v3/channels/list) · [playlistItems.list](https://developers.google.com/youtube/data/reference/rest/v3/playlistItems/list) |
| Instagram | `GET /{ig-user-id}/media` | [Meta Graph API - IG User Media](https://developers.facebook.com/docs/graph-api/reference/shadow-ig-user/media/) |
| TikTok | `POST /v2/video/list/` | [TikTok Display API - List Videos v2](https://developers.tiktok.com/docs/en/tiktok-api-v2-video-list) · [Get Started](https://developers.tiktok.com/docs/en/display-api-get-started) |

The exact fields requested and the provider-to-internal mapping are maintained in `server/integrations.ts` and documented in [official-integrations.md](./official-integrations.md). These provider APIs are distinct from the normalized Social Network API consumed by the MCP client.

The MCP itself does **not** call those provider APIs yet: without `SOCIAL_API_BASE_URL` it reads the public channel page and Atom feed (`server/social-youtube.ts`), which needs no key and no OAuth. Those APIs remain the path for authorized metrics (reach, impressions, comments).

## Normalized Social Network API

The HTTP routes in `server/social-api-client.ts` are our internal contract, not routes offered by YouTube, Meta or TikTok:

| Method | Internal route | Purpose |
| --- | --- | --- |
| GET | `/v1/content?platform={platform}&limit={limit}` | Lists normalized content for one supported platform |
| GET | `/v1/analytics?platform={platform}&accountId={id}&since={date}&until={date}` | Returns the normalized account analytics envelope |

The contract is defined in `server/social-contract.ts`; the local mock implementation is `server/social-mock.ts`. The analytics route is currently an internal contract. It should not be interpreted as evidence that the provider adapters already call a native analytics endpoint for each platform.

## Components

- `server/social-contract.ts`: versioned TypeScript contract shared by the API client, mock and MCP tools.
- `server/social-api-client.ts`: HTTP client for the normalized Social Network API.
- `server/social-mock.ts`: local mock HTTP API with deterministic fixtures for YouTube, Instagram and TikTok (tests and the `SOCIAL_API_BASE_URL` path — it is **not** the default any more).
- `server/social-youtube.ts`: public YouTube reader — real channel numbers, no credentials.
- `server/social-mcp.ts`: stdio MCP server exposing the tools below.
- `server/mcp-http.ts`: the same tools over HTTP (Streamable HTTP, SSE, REST shortcut).
- `tests/social-mcp.test.mjs`: unit and end-to-end protocol tests, including MCP client-to-mock communication.
- `tests/social-youtube.test.mjs`: parser and mapping tests for the public reader, offline.

## MCP tools

### `list_official_content`

Input: `platform` (youtube | instagram | tiktok), `limit` (1–100).

Returns an envelope with `schemaVersion`, `source`, `generatedAt` and `data[]`. Content metrics are numeric or explicit `null`; unavailable metrics are never coerced to zero.

### `get_official_account_analytics`

Input: `platform`, `accountId` (handle `@MaphraMusic` or channel id `UC...`), `since`, `until`.

Returns follower, audience and engagement aggregates, with the same versioned envelope and numeric/null metric types. With the public YouTube source, `followers.current` is the real subscriber count and `publicProfile` carries the channel totals (subscribers, videos, total views, creation date) plus `period`, the real sum of views and likes for the videos published inside `[since, until]`.

## Run locally

Terminal 1 (only for the mock path):

```sh
npm run mock:social
```

Terminal 2, real public data (default — no key, no OAuth):

```sh
npm run mcp:social
```

Or against the normalized API / mock:

```sh
SOCIAL_API_BASE_URL=http://127.0.0.1:8349 npm run mcp:social
```

The MCP server uses stdio transport. Configure the MCP client to launch `node server/dist/social-mcp.js` from the repository root. Keep stdout reserved for MCP protocol messages; diagnostics go to stderr.
The **same tools** are also served over HTTP (`server/dist/mcp-http.js`): `POST /mcp` (Streamable HTTP), `GET /sse` + `POST /messages` (legacy SSE), `GET /api/mcp/tools` (catalog for the UI) and `POST /api/mcp/call` (`{ name, arguments }`). Tools are declared once in `server/mcp-tools.ts`, so stdio and HTTP never diverge — a new tool works on both transports without extra code.

```sh
MCP_PORT=8350 node server/dist/mcp-http.js
```

## Tests

```sh
npm run test:social-mcp
node --test tests/mcp-http-parity.test.mjs
node --test tests/social-youtube.test.mjs
```

The test suite starts an ephemeral mock HTTP server, validates exact response field types and then launches the real MCP server as a child process. An MCP client lists tools and calls them through the protocol. This validates the full client → MCP → HTTP mock path.

`tests/social-youtube.test.mjs` covers the public YouTube reader with fixtures taken from the real channel page and feed, so it runs offline and asserts the exact numbers (863.000 subscribers, 116.357.934 views, 41.497.414 views on Doomed).

`tests/mcp-http-parity.test.mjs` goes further: it compares the tool list from stdio with the HTTP catalog and executes **every** catalog tool through `/api/mcp/call` and through `tools/call` on `/mcp`, so a tool that only exists in one transport fails the suite.

## Authentication boundary

No real social-network credentials are needed for this stage. The API client currently targets the normalized Social Network API and the mock implements its exact response contract. Later authentication should be added to the API client/provider adapter boundary (OAuth tokens and refresh), without changing the MCP tool schemas or the normalized data types. The mock remains available for regression tests.

## Contract guarantees

- `schemaVersion` is explicit and versioned.
- Missing provider metrics are represented as `null`, not zero.
- `metricsAvailability` distinguishes public, authorized and unavailable metrics.
- Platform identity is a closed union.
- Provider-specific payloads must be normalized before entering this contract.
