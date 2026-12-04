# MAPHRA Social Network MCP

## Purpose

The Social Network MCP exposes official MAPHRA content and account analytics to MCP-compatible clients. It is deliberately separated from MaphraGrowthz: external views, followers and engagement are measurement signals and never award community points.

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

## Tests

```sh
npm run test:social-mcp
```

The test suite starts an ephemeral mock HTTP server, validates exact response field types and then launches the real MCP server as a child process. An MCP client lists tools and calls both tools through the protocol. This validates the full client → MCP → HTTP mock path.

## Authentication boundary

No real social-network credentials are needed for this stage. The API client currently targets the normalized Social Network API and the mock implements its exact response contract. Later authentication should be added to the API client/provider adapter boundary (OAuth tokens and refresh), without changing the MCP tool schemas or the normalized data types. The mock remains available for regression tests.

## Contract guarantees

- `schemaVersion` is explicit and versioned.
- Missing provider metrics are represented as `null`, not zero.
- `metricsAvailability` distinguishes public, authorized and unavailable metrics.
- Platform identity is a closed union.
- Provider-specific payloads must be normalized before entering this contract.
