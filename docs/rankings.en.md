# Community rankings

The community rankings have three independent categories: `technical_analysis`, `remix`, and `mashup`. Public results contain approved, published, non-deleted entries only. Each category is ordered by average rating, rating count, creation time (oldest first), then ID. Fewer than three ratings are marked as not yet having consensus.

## Contributions

`POST /api/rankings/{kind}` accepts a title, creator, HTTPS URL, description (20–1,000 characters), optional credits and presentation image, related song keys, and optional metadata. Mashups must reference at least two catalog songs. The server canonicalizes supported platform URLs and rejects duplicate canonical content within a category. New and edited submissions remain private until moderation approves them.

Supported platform metadata includes YouTube, Spotify, SoundCloud, TikTok, Instagram, Vimeo, Bandcamp, and other HTTPS sources. `platform` and `externalId` are derived from the URL; `metadata` stores category-specific details such as software, remix type, or mashup style.

## Browse and search

`GET /api/rankings/{kind}` supports `song`, comma-separated `songs`, `q`, `limit` (maximum 50), and `offset`. The response contains the ordered `top` page and `page` metadata (`total`, `offset`, `limit`, `hasMore`). `GET /api/rankings/search?q=...` searches public titles, creators, descriptions, credits, platform names, and related songs. `GET /api/songs/{songKey}/rankings` returns approved contributions grouped by category for a song page.

## Ownership and review lifecycle

Contributors can inspect their submissions through paginated `GET /api/rankings/mine` (`limit`, `offset`). The owner can edit, soft-delete, or restore a submission through `/api/rankings/content/{id}`. Editing and restoring return the entry to moderation; soft deletion preserves its ratings and audit history. Moderation actions and lifecycle changes record an actor, reason where supplied, timestamp, and content snapshot.

Ratings require an authenticated account. A person can update their own rating, cannot rate their own submission, and can submit one rating per entry. Ratings do not award MaphraGrowthz points.
