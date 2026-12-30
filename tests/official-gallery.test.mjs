import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import Database from 'better-sqlite3';
import sharp from 'sharp';
import {
  asOfficialGalleryActorId,
  asOfficialGalleryByteSize,
  asOfficialGalleryDimension,
  asOfficialGalleryFilename,
  asOfficialGalleryMime,
  createOfficialGalleryStore,
  OFFICIAL_GALLERY_PHOTO_MAX_WIDTH_PX,
  OfficialGalleryError,
  slugifyOfficialGallerySlug,
} from '../server/dist/official-gallery.js';
import {
  asRawImageBuffer,
  optimizeGalleryImage,
} from '../server/dist/image-optimizer.js';
import { createHeartStore } from '../server/dist/hearts.js';
import {
  asLikedGalleryUserId,
  createLikedGalleryResolver,
} from '../server/dist/liked-gallery.js';

test('officialGallery cria galerias, gera slug seguro e impede duplicatas', () => {
  const db = new Database(':memory:');
  const store = createOfficialGalleryStore(db);

  assert.equal(slugifyOfficialGallerySlug('Bastidores & Turnê 2026!'), 'bastidores-turne-2026');
  assert.throws(
    () => store.createGallery({ titlePt: '   ', titleEn: '' }, null),
    (err) => err instanceof OfficialGalleryError && err.status === 400,
  );

  const created = store.createGallery(
    {
      titlePt: 'Bastidores 2026',
      titleEn: '',
      descriptionPt: 'Fotos oficiais dos bastidores.',
    },
    asOfficialGalleryActorId('admin-1'),
  );
  assert.equal(created.slug, 'bastidores-2026');
  assert.equal(created.titlePt, 'Bastidores 2026');
  assert.equal(created.titleEn, 'Bastidores 2026');
  assert.equal(created.descriptionEn, 'Fotos oficiais dos bastidores.');
  assert.equal(created.photoCount, 0);

  assert.throws(
    () => store.createGallery({ titlePt: 'Bastidores 2026' }, asOfficialGalleryActorId('admin-1')),
    (err) => err instanceof OfficialGalleryError && err.status === 409,
  );

  db.close();
});

test('officialGallery salva fotos otimizadas e entrega contrato publico separado de profile_arts', async () => {
  const db = new Database(':memory:');
  db.exec(`
    CREATE TABLE profile_arts (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      filename TEXT,
      mime TEXT,
      size INTEGER NOT NULL DEFAULT 0,
      data BLOB,
      created_at TEXT NOT NULL
    );
    INSERT INTO profile_arts (id, user_id, filename, mime, size, data, created_at)
    VALUES ('user-art-1', 'fan-1', 'fan-art.webp', 'image/webp', 4, X'01020304', '2026-12-30T10:00:00.000Z');
  `);

  const store = createOfficialGalleryStore(db);
  const gallery = store.createGallery(
    { titlePt: 'Show SP', titleEn: 'SP Show' },
    asOfficialGalleryActorId('admin-1'),
  );

  const rawPng = await sharp({
    create: { width: 1920, height: 1080, channels: 3, background: { r: 30, g: 20, b: 45 } },
  }).png().toBuffer();

  const opt = await optimizeGalleryImage(asRawImageBuffer(rawPng), 'palco.png', {
    maxWidth: OFFICIAL_GALLERY_PHOTO_MAX_WIDTH_PX,
  });
  assert.equal(opt.width, 1600);
  assert.equal(opt.height, 900);

  const photo = store.addPhoto(
    gallery.id,
    {
      filename: asOfficialGalleryFilename(opt.filename),
      mime: asOfficialGalleryMime(opt.mime),
      width: asOfficialGalleryDimension(opt.width),
      height: asOfficialGalleryDimension(opt.height),
      sizeBytes: asOfficialGalleryByteSize(opt.size),
      data: opt.data,
      altPt: 'Palco iluminado',
      altEn: 'Lit stage',
    },
    asOfficialGalleryActorId('admin-1'),
  );

  assert.equal(photo.src, `/api/official-gallery/photos/${photo.id}`);
  assert.equal(store.getGalleryById(gallery.id)?.photoCount, 1);

  const binary = store.getPhoto(photo.id);
  assert.ok(binary);
  assert.equal(binary.mime, opt.mime);
  assert.equal(binary.data.length, opt.data.length);

  // Galerias oficiais NUNCA incluem profile_arts
  const publicAlbums = store.listPublicAlbums();
  assert.equal(publicAlbums.length, 1);
  assert.equal(publicAlbums[0].id, 'sp-show');
  assert.equal(publicAlbums[0].photos.length, 1);
  assert.equal(publicAlbums[0].photos[0].id, photo.id);
  assert.equal(publicAlbums[0].photos[0].altPt, 'Palco iluminado');
  assert.equal(publicAlbums[0].photos[0].altEn, 'Lit stage');
  assert.ok(!JSON.stringify(publicAlbums).includes('user-art-1'));

  // Liked gallery resolve foto oficial junto com arte de perfil
  const hearts = createHeartStore(db);
  hearts.toggle('u:alice', 'gallery', photo.id, true);
  hearts.toggle('u:alice', 'gallery', 'user-art-1', true);

  const resolver = createLikedGalleryResolver({
    repoRoot: '/nonexistent-test-dir',
    listHeartEntries: (uid) => hearts.mineAllDetailed(`u:${uid}`, 'gallery'),
    findArtMeta: (id) => (id === 'user-art-1' ? { id: 'user-art-1', user_id: 'fan-1', filename: 'fan-art.webp' } : undefined),
    findOfficialPhotoMeta: (id) => store.getPhotoMeta(id),
    findNickByUserId: (uid) => (uid === 'fan-1' ? 'fanzoca' : null),
  });
  const liked = resolver.resolveForUser(asLikedGalleryUserId('alice'));
  assert.equal(liked.length, 2);
  const officialItem = liked.find((item) => item.id === photo.id);
  assert.ok(officialItem);
  assert.equal(officialItem.kind, 'gallery');
  assert.equal(officialItem.album, 'sp-show');
  assert.equal(officialItem.src, `/api/official-gallery/photos/${photo.id}`);

  db.close();
});

test('server/index.ts e admin.html expoem criacao de galerias oficiais apenas para admin', () => {
  const html = readFileSync(new URL('../server/admin.html', import.meta.url), 'utf8');
  assert.match(html, /Galerias oficiais/);
  assert.match(html, /\/api\/admin\/official-galleries/);
  assert.match(html, /currentRole !== 'admin'/);
  assert.match(html, /\/gallery\//);

  const src = readFileSync(new URL('../server/index.ts', import.meta.url), 'utf8');
  assert.match(src, /url\.pathname === '\/api\/admin\/official-galleries'/);
  assert.match(src, /officialGallery\.listPublicAlbums\(\)/);
  assert.match(src, /official-gallery\\\/photos\\\//);
  assert.match(src, /if \(!isFullAdmin\) return denyReviewer\(\);/);
});
