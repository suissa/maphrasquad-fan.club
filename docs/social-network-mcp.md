# MAPHRA Social Network MCP

## Purpose

The Social Network MCP exposes official MAPHRA content and account analytics to MCP-compatible clients. It is deliberately separated from MaphraGrowthz: external views, followers and engagement are measurement signals and never award community points.

## Provider API references

The official provider payloads and endpoint shapes used by the content collectors are documented by the platforms themselves:

| Platform | Provider endpoint used by the collector | Official API documentation |
| --- | --- | --- |
| YouTube | `GET channels.list` and `GET playlistItems.list` | [YouTube Data API v3 - channels.list](https://developers.google.com/youtube/data/reference/rest/v3/channels/list) · [playlistItems.list](https://developers.google.com/youtube/data/reference/rest/v3/playlistItems/list) |
| Instagram | `GET /{ig-user-id}/media` | [Meta Graph API - IG User Media](https://developers.facebook.com/docs/graph-api/reference/shadow-ig-user/media/) |
| TikTok | `POST /v2/video/list/` | [TikTok Display API - List Videos v2](https://developers.tiktok.com/docs/en/tiktok-api-v2-video-list) · [Get Started](https://developers.tiktok.com/docs/en/display-api-get-started) |

The exact fields requested and the provider-to-internal mapping are maintained in `server/integrations.ts` and documented in [official-integrations.md](./official-integrations.md). These provider APIs are distinct from the normalized Social Network API consumed by the MCP client.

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
- `server/social-mock.ts`: local mock HTTP API with deterministic fixtures for YouTube, Instagram and TikTok.
- `server/social-mcp.ts`: stdio MCP server exposing the tools below.
- `tests/social-mcp.test.mjs`: unit and end-to-end protocol tests, including MCP client-to-mock communication.

## MCP tools

### `list_official_content`

Input: `platform` (youtube | instagram | tiktok), `limit` (1–100).

Returns an envelope with `schemaVersion`, `source`, `generatedAt` and `data[]`. Content metrics are numeric or explicit `null`; unavailable metrics are never coerced to zero.

### `get_official_account_analytics`

Input: `platform`, `accountId`, `since`, `until`.

Returns follower, audience and engagement aggregates, with the same versioned envelope and numeric/null metric types.

## Run locally

Terminal 1:

```sh
npm run mock:social
```

Terminal 2:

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
```

The test suite starts an ephemeral mock HTTP server, validates exact response field types and then launches the real MCP server as a child process. An MCP client lists tools and calls them through the protocol. This validates the full client → MCP → HTTP mock path.

`tests/mcp-http-parity.test.mjs` goes further: it compares the tool list from stdio with the HTTP catalog and executes **every** catalog tool through `/api/mcp/call` and through `tools/call` on `/mcp`, so a tool that only exists in one transport fails the suite.

## Authentication boundary

No real social-network credentials are needed for this stage. The API client currently targets the normalized Social Network API and the mock implements its exact response contract. Later authentication should be added to the API client/provider adapter boundary (OAuth tokens and refresh), without changing the MCP tool schemas or the normalized data types. The mock remains available for regression tests.

## Contract guarantees

- `schemaVersion` is explicit and versioned.
- Missing provider metrics are represented as `null`, not zero.
- `metricsAvailability` distinguishes public, authorized and unavailable metrics.
- Platform identity is a closed union.
- Provider-specific payloads must be normalized before entering this contract.
