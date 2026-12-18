# Admin dashboard and PostgreSQL content management

The Vite/React admin is available at `/admin/` (redirects to `/app/admin/`). On first access, when no active administrator exists, the page offers a one-time bootstrap form for a username and password. The first successful setup request is serialized in SQLite so concurrent requests cannot create multiple initial administrators. Usernames are stored in the existing account email field as `<username>@admin.local`; subsequent login accepts either that username or an existing account email. The initial password must contain at least 12 characters and is stored using the existing per-user scrypt password hash. Setup closes permanently once an active admin exists. The dashboard uses the existing HttpOnly, SameSite=Lax session cookie. The existing analytics, account, event, reach, forum, ranking and community systems remain the source of truth for their current metrics.

## PostgreSQL

Set `DATABASE_URL` in `.env` for the API service; `docker-compose.yml` passes it through to both the production and watch containers. The repository `.env.example` documents the required variables. The CMS creates the `cms_posts`, `cms_galleries` and `cms_gallery_photos` tables on the first CMS API request. PostgreSQL stores bilingual blog content and gallery image bytes; uploaded images are limited to 8 MiB and JPEG, PNG, WebP or GIF. After each content mutation, the service atomically refreshes `data/cms-content.json` as a JSON snapshot containing the posts, galleries, published article projections and gallery metadata. PostgreSQL remains authoritative; the snapshot is a portable export, not a second write target. Configure TLS with `PGSSLMODE=require` when required by the provider.

The legacy site analytics and community tables are still SQLite today. The dashboard reads those existing endpoints rather than pretending that their records have already been migrated. PostgreSQL is the authoritative store for content created in this CMS. Existing generated JSON remains part of the current static build pipeline and is not overwritten by an admin request.

## Endpoints

- `GET /api/auth/admin-setup/status` (public; reports whether initial setup is still available)
- `POST /api/auth/admin-setup` (public only until the first active admin is created; creates the initial admin and signs it in)
- `GET /api/admin/cms/overview`
- `GET|POST /api/admin/cms/posts`
- `GET|POST /api/admin/cms/galleries`
- `POST /api/admin/cms/galleries/:id/photos`
- `GET /api/cms/gallery-photos/:id`

Every `/api/admin/*` endpoint, including analytics, exports, moderation and CMS operations, requires an authenticated session whose account has the `admin` role. The static admin route only serves the login/setup shell; no dashboard data is exposed until authentication succeeds. Public photo reads return only image bytes and content type; private CMS metadata remains behind admin authentication.

## Development

Run the existing API and Vite app as documented in the root and `web/package.json`. Set `DATABASE_URL` before starting the API. The admin is responsive and uses the site's CSS design tokens and fonts.
