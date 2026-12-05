#!/usr/bin/env node
/**
 * maphrasquad — auditoria da galeria (issue #28)
 *
 * Uso:
 *   node scripts/check-gallery.mjs           # valida pastas, tags e metadados
 *   node scripts/check-gallery.mjs --dist    # confere tambem os arquivos publicados em dist/assets/gallery
 *
 * Sai com codigo 1 quando a galeria esta inconsistente.
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateGallery } from './lib/gallery.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const GALLERY_DIR = join(ROOT, 'images', 'gallery');
const DIST_GALLERY = join(ROOT, 'dist', 'assets', 'gallery');
const checkDist = new Set(process.argv.slice(2)).has('--dist');

function readJson(relative, fallback) {
  const path = join(ROOT, relative);
  return existsSync(path) ? JSON.parse(readFileSync(path, 'utf8')) : fallback;
}

function scanAlbums() {
  if (!existsSync(GALLERY_DIR)) return [];
  return readdirSync(GALLERY_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' }))
    .map((entry) => {
      const albumId = entry.name;
      const files = readdirSync(join(GALLERY_DIR, albumId))
        .filter((file) => /\.(webp|jpe?g|png)$/i.test(file))
        .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));
      return { id: albumId, files, photos: files.map((file) => ({ id: albumId + '/' + file, albumId })) };
    })
    .filter((album) => album.files.length > 0);
}

function main() {
  const albums = scanAlbums();
  const tags = readJson('data/gallery-tags.json', {});
  const metadata = readJson('data/gallery.json', {});
  const result = validateGallery({ albums, tags, metadata });
  const errors = [...result.errors];

  if (checkDist) {
    for (const album of albums) {
      for (const file of album.files) {
        const path = join(DIST_GALLERY, album.id, file);
        if (!existsSync(path)) errors.push('imagem ausente em dist: assets/gallery/' + album.id + '/' + file);
      }
    }
  }

  const total = albums.reduce((sum, album) => sum + album.photos.length, 0);
  console.log(albums.length + ' albuns, ' + total + ' fotos');
  for (const album of albums) {
    const entry = (metadata.albums || {})[album.id] || {};
    console.log(' - ' + album.id.padEnd(24) + String(album.photos.length).padStart(3) + ' foto(s)' +
      (entry.author ? ' · autor: ' + entry.author : '') +
      (entry.license ? ' · licenca: ' + entry.license : '') +
      (entry.hidden ? ' · OCULTO' : ''));
  }

  if (result.hidden.length) {
    console.log('\nocultos:');
    for (const item of result.hidden) console.log(' - ' + item);
  }
  if (result.warnings.length) {
    console.log('\navisos:');
    for (const warning of result.warnings) console.log(' - ' + warning);
  }
  if (errors.length) {
    console.error('\nerros:');
    for (const error of errors) console.error(' - ' + error);
    process.exit(1);
  }
  console.log('\ngaleria consistente' + (checkDist ? ' (arquivos publicados conferidos)' : ''));
}

main();
