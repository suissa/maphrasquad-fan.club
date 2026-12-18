import { randomUUID } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import postgres from 'postgres';

let cmsPool: ReturnType<typeof postgres> | null = null;
let cmsSchemaReady: Promise<void> | null = null;

function requirePool(): ReturnType<typeof postgres> {
  if (cmsPool) return cmsPool;
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw Object.assign(new Error('DATABASE_URL is required to use the PostgreSQL CMS'), { status: 503 });
  cmsPool = postgres(connectionString, {
    ssl: process.env.PGSSLMODE === 'require' ? 'require' : false,
    max: Number(process.env.PGPOOL_MAX || 5),
    idle_timeout: 30,
    connect_timeout: 5,
  });
  return cmsPool;
}

export function ensureCmsSchema(): Promise<void> {
  if (cmsSchemaReady) return cmsSchemaReady;
  cmsSchemaReady = (async () => {
  const db = requirePool();
  const statements = [
    `CREATE TABLE IF NOT EXISTS cms_posts (
      id UUID PRIMARY KEY, slug TEXT NOT NULL UNIQUE,
      title_en TEXT NOT NULL, body_en TEXT NOT NULL,
      title_pt TEXT NOT NULL, body_pt TEXT NOT NULL,
      excerpt_en TEXT NOT NULL DEFAULT '', excerpt_pt TEXT NOT NULL DEFAULT '',
      tags TEXT[] NOT NULL DEFAULT '{}',
      status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published')),
      published_at TIMESTAMPTZ, created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )`,
    'CREATE INDEX IF NOT EXISTS cms_posts_status_date ON cms_posts(status, published_at DESC)',
    `CREATE TABLE IF NOT EXISTS cms_galleries (
      id UUID PRIMARY KEY, slug TEXT NOT NULL UNIQUE,
      title_en TEXT NOT NULL, title_pt TEXT NOT NULL,
      description_en TEXT NOT NULL DEFAULT '', description_pt TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )`,
    `CREATE TABLE IF NOT EXISTS cms_gallery_photos (
      id UUID PRIMARY KEY, gallery_id UUID NOT NULL REFERENCES cms_galleries(id) ON DELETE CASCADE,
      filename TEXT NOT NULL, mime_type TEXT NOT NULL,
      alt_en TEXT NOT NULL DEFAULT '', alt_pt TEXT NOT NULL DEFAULT '',
      image_data BYTEA NOT NULL, size_bytes INTEGER NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )`,
    'CREATE INDEX IF NOT EXISTS cms_gallery_photos_gallery ON cms_gallery_photos(gallery_id, created_at DESC)',
  ];
  for (const statement of statements) await db.unsafe(statement);
  })().catch(error => { cmsSchemaReady = null; throw error; });
  return cmsSchemaReady;
}

async function writeCmsJsonSnapshot(): Promise<void> {
  try {
    const [posts, galleries, articles, albums] = await Promise.all([
      cmsListPosts(), cmsListGalleries(), cmsPublicPosts(), cmsPublicGalleries(),
    ]);
    const directory = process.env.DATA_DIR || join(process.cwd(), 'data');
    mkdirSync(directory, { recursive: true });
    const target = join(directory, 'cms-content.json');
    const temporary = target + '.tmp';
    writeFileSync(temporary, JSON.stringify({ version: 1, generatedAt: new Date().toISOString(), posts, galleries, articles, albums }, null, 2) + '\n', 'utf8');
    renameSync(temporary, target);
  } catch {
    // PostgreSQL remains authoritative; a snapshot write must not roll back a saved CMS record.
  }
}

const clean = (v: unknown, max = 12000) => String(v ?? '').replace(/\u0000/g, '').trim().slice(0, max);
const slugify = (v: string) => v.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80);

export async function cmsOverview() {
  const db = requirePool();
  const [posts, galleries, photos] = await Promise.all([
    db.unsafe("SELECT count(*)::int AS total, count(*) FILTER (WHERE status='published')::int AS published, count(*) FILTER (WHERE status='draft')::int AS drafts FROM cms_posts"),
    db.unsafe('SELECT count(*)::int AS total FROM cms_galleries'),
    db.unsafe('SELECT count(*)::int AS total FROM cms_gallery_photos'),
  ]);
  return { posts: posts[0], galleries: galleries[0].total, photos: photos[0].total };
}
export async function cmsListPosts() {
  return (await requirePool().unsafe(`SELECT id, slug, title_en AS "titleEn", title_pt AS "titlePt", excerpt_en AS "excerptEn", excerpt_pt AS "excerptPt", body_en AS "bodyEn", body_pt AS "bodyPt", tags, status, published_at AS "publishedAt", created_at AS "createdAt", updated_at AS "updatedAt" FROM cms_posts ORDER BY updated_at DESC`));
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
  const result = await db.unsafe(`
    INSERT INTO cms_posts (id, slug, title_en, body_en, title_pt, body_pt, excerpt_en, excerpt_pt, tags, status, published_at)
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,CASE WHEN $10='published' THEN now() ELSE NULL END)
    ON CONFLICT (slug) DO UPDATE SET title_en=EXCLUDED.title_en, body_en=EXCLUDED.body_en,
      title_pt=EXCLUDED.title_pt, body_pt=EXCLUDED.body_pt, excerpt_en=EXCLUDED.excerpt_en,
      excerpt_pt=EXCLUDED.excerpt_pt, tags=EXCLUDED.tags, status=EXCLUDED.status,
      published_at=CASE WHEN EXCLUDED.status='published' THEN COALESCE(cms_posts.published_at, now()) ELSE NULL END,
      updated_at=now()
    RETURNING id, slug, status, updated_at AS "updatedAt"`,
    [id, slug, titleEn, bodyEn, titlePt, bodyPt, clean(input.excerptEn, 400), clean(input.excerptPt, 400), tags, status]);
  await writeCmsJsonSnapshot();
  return result[0];
}
export async function cmsListGalleries() {
  const db = requirePool();
  const legacyPath = [join(process.cwd(), 'web', 'data', 'content.json'), join(process.cwd(), 'dist', 'data', 'content.json'), join(process.cwd(), 'web', 'dist', 'data', 'content.json')].find(path => existsSync(path));
  if (legacyPath) {
    try {
      const content = JSON.parse(readFileSync(legacyPath, 'utf8')) as { gallery?: { albums?: Array<{id?:string;description?:string|null}> } };
      for (const album of content.gallery?.albums ?? []) {
        const slug = slugify(String(album.id ?? ''));
        if (!slug) continue;
        await db.unsafe(
          `INSERT INTO cms_galleries (id,slug,title_en,title_pt,description_en,description_pt)
           VALUES ($1,$2,$3,$3,$4,$4) ON CONFLICT (slug) DO NOTHING`,
          [randomUUID(),slug,String(album.id).slice(0,120),String(album.description ?? '').slice(0,500)]
        );
      }
    } catch { /* keep admin usable if the static content bridge is unavailable */ }
  }
  return (await requirePool().unsafe(`
    SELECT g.id, g.slug, g.title_en AS "titleEn", g.title_pt AS "titlePt",
      g.description_en AS "descriptionEn", g.description_pt AS "descriptionPt",
      g.sort_order AS "sortOrder", g.created_at AS "createdAt",
      count(p.id)::int AS "photoCount"
    FROM cms_galleries g LEFT JOIN cms_gallery_photos p ON p.gallery_id=g.id
    GROUP BY g.id ORDER BY g.sort_order, g.created_at DESC
  `));
}
export async function cmsCreateGallery(input: Record<string, unknown>) {
  const titleEn = clean(input.titleEn, 120), titlePt = clean(input.titlePt, 120);
  if (!titleEn || !titlePt) throw Object.assign(new Error('Gallery titles in both languages are required'), { status: 400 });
  const slug = slugify(clean(input.slug || titleEn, 100));
  if (!slug) throw Object.assign(new Error('Invalid gallery slug'), { status: 400 });
  const id = randomUUID();
  const result = await requirePool().unsafe(`
    INSERT INTO cms_galleries (id,slug,title_en,title_pt,description_en,description_pt)
    VALUES ($1,$2,$3,$4,$5,$6) ON CONFLICT (slug) DO UPDATE SET title_en=EXCLUDED.title_en,title_pt=EXCLUDED.title_pt,description_en=EXCLUDED.description_en,description_pt=EXCLUDED.description_pt RETURNING id,slug,title_en AS "titleEn",title_pt AS "titlePt"
  `, [id,slug,titleEn,titlePt,clean(input.descriptionEn,500),clean(input.descriptionPt,500)]);
  await writeCmsJsonSnapshot();
  return result[0];
}
export async function cmsAddPhoto(galleryId: string, input: Record<string, unknown>) {
  const filename = clean(input.filename, 180) || 'upload';
  const mime = clean(input.mimeType, 80);
  const encoded = String(input.dataBase64 ?? '');
  if (!/^image\/(jpeg|png|webp|gif)$/.test(mime)) throw Object.assign(new Error('Only JPEG, PNG, WebP and GIF images are supported'), { status: 400 });
  if (!/^[A-Za-z0-9+/]*={0,2}$/.test(encoded)) throw Object.assign(new Error('Invalid image payload'), { status: 400 });
  const data = Buffer.from(encoded, 'base64');
  if (!data.length || data.length > 8 * 1024 * 1024) throw Object.assign(new Error('Image must be between 1 byte and 8 MB'), { status: 413 });
  const isPng = data.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10]));
  const isJpeg = data[0] === 0xff && data[1] === 0xd8 && data[2] === 0xff;
  const isGif = data.subarray(0, 6).toString('ascii').startsWith('GIF8');
  const isWebp = data.subarray(0, 4).toString('ascii') === 'RIFF' && data.subarray(8, 12).toString('ascii') === 'WEBP';
  if (!({ 'image/png': isPng, 'image/jpeg': isJpeg, 'image/gif': isGif, 'image/webp': isWebp } as Record<string, boolean>)[mime]) {
    throw Object.assign(new Error('Image content does not match its declared MIME type'), { status: 400 });
  }
  const id = randomUUID();
  const result = await requirePool().unsafe(`
    INSERT INTO cms_gallery_photos (id,gallery_id,filename,mime_type,alt_en,alt_pt,image_data,size_bytes)
    SELECT $1,id,$3,$4,$5,$6,$7,$8 FROM cms_galleries WHERE id=$2
    RETURNING id, gallery_id AS "galleryId", filename, mime_type AS "mimeType", size_bytes AS "sizeBytes"
  `, [id,galleryId,filename,mime,clean(input.altEn,180),clean(input.altPt,180),data,data.length]);
  if (!result.length) throw Object.assign(new Error('Gallery not found'), { status: 404 });
  await writeCmsJsonSnapshot();
  return result[0];
}
export async function cmsPhoto(photoId: string) {
  const result = await requirePool().unsafe('SELECT image_data AS data, mime_type AS mime, filename FROM cms_gallery_photos WHERE id=$1',[photoId]);
  return result[0] as unknown as {data: Buffer; mime: string; filename: string} | undefined;
}

export async function cmsPublicPosts() {
  const rows = await requirePool().unsafe(`
    SELECT slug, title_en, body_en, excerpt_en, title_pt, body_pt, excerpt_pt,
      tags, published_at, created_at
    FROM cms_posts WHERE status='published'
    ORDER BY COALESCE(published_at, created_at) DESC
  `);
  return rows.flatMap(row => [
    { slug: row.slug, title: row.title_en, body: row.body_en, excerpt: row.excerpt_en, tags: row.tags, language: 'en', date: row.published_at || row.created_at },
    { slug: row.slug, title: row.title_pt, body: row.body_pt, excerpt: row.excerpt_pt, tags: row.tags, language: 'pt-BR', date: row.published_at || row.created_at },
  ]);
}
export async function cmsPublicGalleries() {
  const rows = await requirePool().unsafe(`
    SELECT g.id, g.slug, g.title_en, g.title_pt, g.description_en, g.description_pt,
      p.id AS photo_id, p.alt_en, p.alt_pt
    FROM cms_galleries g LEFT JOIN cms_gallery_photos p ON p.gallery_id=g.id
    ORDER BY g.sort_order, g.created_at DESC, p.created_at DESC
  `);
  const albums = new Map<string, { id:string; titleEn:string; titlePt:string; author:null; license:string; description:string|null; descriptionPt:string|null; photos:Array<{id:string;src:string;altEn:string;altPt:string}> }>();
  for (const row of rows) {
    let album = albums.get(row.id);
    if (!album) {
      album = { id: row.slug, titleEn: row.title_en, titlePt: row.title_pt, author: null, license: '', description: row.description_en || null, descriptionPt: row.description_pt || null, photos: [] };
      albums.set(row.id, album);
    }
    if (row.photo_id) album.photos.push({
      id: row.photo_id,
      src: '/api/cms/gallery-photos/' + row.photo_id,
      altEn: row.alt_en || row.title_en,
      altPt: row.alt_pt || row.title_pt,
    });
  }
  return [...albums.values()].map(album => ({
    ...album,
    photos: album.photos.map(photo => ({ id: photo.id, src: photo.src, alt: photo.altEn, altEn: photo.altEn, altPt: photo.altPt }))
  }));
}
