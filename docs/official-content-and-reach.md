# Official MAPHRA updates and reach measurement

This document describes the implementation tracked by [#32](https://github.com/suissa/maphrasquad-fan.club/issues/32) and [#31](https://github.com/suissa/maphrasquad-fan.club/issues/31).

## Official content collection

The daily GitHub Actions workflow `.github/workflows/official-content.yml` runs at 09:17 UTC and can also be started manually. It executes `npm run sync:official-content` and commits changes to `data/official-content.json`.

### Sources and authorization

- **YouTube:** uses the public YouTube Atom feed for the official channel. The channel ID defaults to the ID already stored in `data/site.json` (`UCaUbhZHASlYW9TlrKt1rLYg`). No API key or account access is required for this public feed.
- **Instagram:** uses the Instagram Graph API only when `MAPHRA_INSTAGRAM_USER_ID` and `MAPHRA_INSTAGRAM_ACCESS_TOKEN` are configured. The token must be issued by an account with the required permissions.
- **TikTok:** uses the TikTok Display API only when `MAPHRA_TIKTOK_ACCESS_TOKEN` is configured and authorized for the official account.

Missing credentials are reported as `not_configured`; they are not treated as successful empty feeds. API failures preserve the previously collected items and record an error status. The collector deduplicates by platform content ID, stores the canonical source URL, and never downloads or republishes protected media.

Configure repository Actions variables/secrets:

| Name | Type | Purpose |
|---|---|---|
| `MAPHRA_YOUTUBE_CHANNEL_ID` | Variable | Official YouTube channel ID; defaults to `data/site.json` |
| `MAPHRA_INSTAGRAM_USER_ID` | Variable | Authorized Instagram professional-account ID |
| `MAPHRA_INSTAGRAM_ACCESS_TOKEN` | Secret | Instagram Graph API access token |
| `MAPHRA_TIKTOK_ACCESS_TOKEN` | Secret | TikTok Display API access token |

The generated static page is `novidades.html`. It displays the latest synchronized public posts and their original links. Collection is daily, not real-time.

## Reach and discovery measurement

The browser tracker records `outbound_click` events for external links. It stores the destination origin/path, platform classification, source page, and available UTM source; query strings and fragments are deliberately excluded from destination URLs.

The authenticated admin endpoint `GET /api/admin/reach?days=30` returns:
- event totals, unique first-party visitor IDs, page views and outbound clicks;
- counts by event type and day;
- top outbound destinations and UTM/referral source labels;
- methodology notes that distinguish observed clicks from actual reach or conversion.

The aggregation does not expose visitor IDs or user profiles. Unique visitors are first-party browser identifiers, not platform-wide audience reach. Outbound clicks do not prove that the destination loaded. UTM/referrer values are attribution signals, not causal proof.

Views, impressions, plays, follower counts and external reach remain analytics only. They never generate MaphraGrowthz points. MaphraGrowthz continues to recognize validated community contributions in its separate ledger.

## Operational notes

- Node.js 24 is used by CI and the collector.
- Run locally with `npm run sync:official-content`.
- Run the static build with `npm run build`.
- Query reach metrics while authenticated as an administrator.
- If Instagram or TikTok credentials are not configured, the YouTube feed remains usable and the other sources clearly report `not_configured`.
