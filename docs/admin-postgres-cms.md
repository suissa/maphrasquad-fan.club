# Admin dashboard and PostgreSQL content management

The Vite/React admin is available at `/admin/` (redirects to `/app/admin/`) and uses the existing administrator session cookie. The existing analytics, account, event, reach, forum, ranking and community systems remain the source of truth for their current metrics.

## PostgreSQL

Set `DATABASE_URL` in `.env` for the API service; `docker-compose.yml` passes it through to both the production and watch containers. The repository `.env.example` documents the required variables. The CMS creates the `cms_posts`, `cms_galleries` and `cms_gallery_photos` tables on the first CMS API request. PostgreSQL stores bilingual blog content and gallery image bytes; uploaded images are limited to 8 MiB and JPEG, PNG, WebP or GIF. After each content mutation, the service atomically refreshes `data/cms-content.json` as a JSON snapshot containing the posts, galleries, published article projections and gallery metadata. PostgreSQL remains authoritative; the snapshot is a portable export, not a second write target. Configure TLS with `PGSSLMODE=require` when required by the provider.

The legacy site analytics and community tables are still SQLite today. The dashboard reads those existing endpoints rather than pretending that their records have already been migrated. PostgreSQL is the authoritative store for content created in this CMS. Existing generated JSON remains part of the current static build pipeline and is not overwritten by an admin request.

## Endpoints

- `GET /api/admin/cms/overview`
- `GET|POST /api/admin/cms/posts`
- `GET|POST /api/admin/cms/galleries`
- `POST /api/admin/cms/galleries/:id/photos`
- `GET /api/cms/gallery-photos/:id`

All write and admin-read endpoints require the existing `admin` role. Public photo reads return only image bytes and content type; private CMS metadata remains behind admin authentication.

## Development

Run the existing API and Vite app as documented in the root and `web/package.json`. Set `DATABASE_URL` before starting the API. The admin is responsive and uses the site's CSS design tokens and fonts.
