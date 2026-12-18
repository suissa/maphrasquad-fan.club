import { randomUUID } from 'node:crypto';
import { Pool } from 'pg';

const connectionString = process.env.DATABASE_URL;
export const cmsPool = connectionString ? new Pool({
  connectionString,
  ssl: process.env.PGSSLMODE === 'require' ? { rejectUnauthorized: false } : undefined,
  max: Number(process.env.PGPOOL_MAX || 5),
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 5_000,
}) : null;

export async function ensureCmsSchema(): Promise<void> {
  if (!cmsPool) return;
  await cmsPool.query(`
    CREATE TABLE IF NOT EXISTS cms_posts (
      id UUID PRIMARY KEY, slug TEXT NOT NULL UNIQUE,
      title_en TEXT NOT NULL, body_en TEXT NOT NULL,
      title_pt TEXT NOT NULL, body_pt TEXT NOT NULL,
      excerpt_en TEXT NOT NULL DEFAULT '', excerpt_pt TEXT NOT NULL DEFAULT '',
      tags TEXT[] NOT NULL DEFAULT '{}',
      status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published')),
      published_at TIMESTAMPTZ, created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );
    CREATE INDEX IF NOT EXISTS cms_posts_status_date ON cms_posts(status, published_at DESC);
    CREATE TABLE IF NOT EXISTS cms_galleries (
      id UUID PRIMARY KEY, slug TEXT NOT NULL UNIQUE,
      title_en TEXT NOT NULL, title_pt TEXT NOT NULL,
      description_en TEXT NOT NULL DEFAULT '', description_pt TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );
    CREATE TABLE IF NOT EXISTS cms_gallery_photos (
      id UUID PRIMARY KEY, gallery_id UUID NOT NULL REFERENCES cms_galleries(id) ON DELETE CASCADE,
      filename TEXT NOT NULL, mime_type TEXT NOT NULL,
      alt_en TEXT NOT NULL DEFAULT '', alt_pt TEXT NOT NULL DEFAULT '',
      image_data BYTEA NOT NULL, size_bytes INTEGER NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );
    CREATE INDEX IF NOT EXISTS cms_gallery_photos_gallery ON cms_gallery_photos(gallery_id, created_at DESC);
  `);
}

function requirePool(): Pool {
  if (!cmsPool) throw Object.assign(new Error('DATABASE_URL is required to use the PostgreSQL CMS'), { status: 503 });
  return cmsPool;
}
const clean = (v: unknown, max = 12000) => String(v ?? '').replace(/\u0000/g, '').trim().slice(0, max);
const slugify = (v: string) => v.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80);

export async function cmsOverview() {
  const db = requirePool();
  const [posts, galleries, photos] = await Promise.all([
    db.query("SELECT count(*)::int AS total, count(*) FILTER (WHERE status='published')::int AS published, count(*) FILTER (WHERE status='draft')::int AS drafts FROM cms_posts"),
    db.query('SELECT count(*)::int AS total FROM cms_galleries'),
    db.query('SELECT count(*)::int AS total FROM cms_gallery_photos'),
  ]);
  return { posts: posts.rows[0], galleries: galleries.rows[0].total, photos: photos.rows[0].total };
}
export async function cmsListPosts() {
  return (await requirePool().query(`SELECT id, slug, title_en AS "titleEn", title_pt AS "titlePt", excerpt_en AS "excerptEn", excerpt_pt AS "excerptPt", body_en AS "bodyEn", body_pt AS "bodyPt", tags, status, published_at AS "publishedAt", created_at AS "createdAt", updated_at AS "updatedAt" FROM cms_posts ORDER BY updated_at DESC`)).rows;
}
export async function cmsSavePost(input: Record<string, unknown>) {
  const db = requirePool();
  const titleEn = clean(input.titleEn, 180), titlePt = clean(input.titlePt, 180);
  const bodyEn = clean(input.bodyEn), bodyPt = clean(input.bodyPt);
  if (!titleEn || !titlePt || !bodyEn || !bodyPt) throw Object.assign(new Error('Both language titles and bodies are required'), { status: 400 });
  const slug = slugify(clean(input.slug || titleEn, 100));
  if (!slug) throw Object.assign(new Error('Invalid post slug'), { status: 400 });
  const status = input.status === 'published' ? 'published' : 'draft';
  const tags = Array.isArray(input.tags) ? input.tags.map(x => clean(x, 40)).filter(Boolean).slice(0, 12) : [];
  const id = randomUUID();
  const result = await db.query(`
    INSERT INTO cms_posts (id, slug, title_en, body_en, title_pt, body_pt, excerpt_en, excerpt_pt, tags, status, published_at)
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,CASE WHEN $10='published' THEN now() ELSE NULL END)
    ON CONFLICT (slug) DO UPDATE SET title_en=EXCLUDED.title_en, body_en=EXCLUDED.body_en,
      title_pt=EXCLUDED.title_pt, body_pt=EXCLUDED.body_pt, excerpt_en=EXCLUDED.excerpt_en,
      excerpt_pt=EXCLUDED.excerpt_pt, tags=EXCLUDED.tags, status=EXCLUDED.status,
      published_at=CASE WHEN EXCLUDED.status='published' THEN COALESCE(cms_posts.published_at, now()) ELSE NULL END,
      updated_at=now()
    RETURNING id, slug, status, updated_at AS "updatedAt"`,
    [id, slug, titleEn, bodyEn, titlePt, bodyPt, clean(input.excerptEn, 400), clean(input.excerptPt, 400), tags, status]);
  return result.rows[0];
}
export async function cmsListGalleries() {
  return (await requirePool().query(`
    SELECT g.id, g.slug, g.title_en AS "titleEn", g.title_pt AS "titlePt",
      g.description_en AS "descriptionEn", g.description_pt AS "descriptionPt",
      g.sort_order AS "sortOrder", g.created_at AS "createdAt",
      count(p.id)::int AS "photoCount"
    FROM cms_galleries g LEFT JOIN cms_gallery_photos p ON p.gallery_id=g.id
    GROUP BY g.id ORDER BY g.sort_order, g.created_at DESC
  `)).rows;
}
export async function cmsCreateGallery(input: Record<string, unknown>) {
  const titleEn = clean(input.titleEn, 120), titlePt = clean(input.titlePt, 120);
  if (!titleEn || !titlePt) throw Object.assign(new Error('Gallery titles in both languages are required'), { status: 400 });
  const slug = slugify(clean(input.slug || titleEn, 100));
  if (!slug) throw Object.assign(new Error('Invalid gallery slug'), { status: 400 });
  const id = randomUUID();
  const result = await requirePool().query(`
    INSERT INTO cms_galleries (id,slug,title_en,title_pt,description_en,description_pt)
    VALUES ($1,$2,$3,$4,$5,$6) RETURNING id,slug,title_en AS "titleEn",title_pt AS "titlePt"
  `, [id,slug,titleEn,titlePt,clean(input.descriptionEn,500),clean(input.descriptionPt,500)]);
  return result.rows[0];
}
export async function cmsAddPhoto(galleryId: string, input: Record<string, unknown>) {
  const filename = clean(input.filename, 180) || 'upload';
  const mime = clean(input.mimeType, 80);
  const encoded = String(input.dataBase64 ?? '');
  if (!/^image\/(jpeg|png|webp|gif)$/.test(mime)) throw Object.assign(new Error('Only JPEG, PNG, WebP and GIF images are supported'), { status: 400 });
  if (!/^[A-Za-z0-9+/]*={0,2}$/.test(encoded)) throw Object.assign(new Error('Invalid image payload'), { status: 400 });
  const data = Buffer.from(encoded, 'base64');
  if (!data.length || data.length > 8 * 1024 * 1024) throw Object.assign(new Error('Image must be between 1 byte and 8 MB'), { status: 413 });
  const id = randomUUID();
  const result = await requirePool().query(`
    INSERT INTO cms_gallery_photos (id,gallery_id,filename,mime_type,alt_en,alt_pt,image_data,size_bytes)
    SELECT $1,id,$3,$4,$5,$6,$7,$8 FROM cms_galleries WHERE id=$2
    RETURNING id, gallery_id AS "galleryId", filename, mime_type AS "mimeType", size_bytes AS "sizeBytes"
  `, [id,galleryId,filename,mime,clean(input.altEn,180),clean(input.altPt,180),data,data.length]);
  if (!result.rowCount) throw Object.assign(new Error('Gallery not found'), { status: 404 });
  return result.rows[0];
}
export async function cmsPhoto(photoId: string) {
  const result = await requirePool().query('SELECT image_data AS data, mime_type AS mime, filename FROM cms_gallery_photos WHERE id=$1',[photoId]);
  return result.rows[0] as {data: Buffer; mime: string; filename: string} | undefined;
}
