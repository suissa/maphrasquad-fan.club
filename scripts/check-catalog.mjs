#!/usr/bin/env node
/**
 * maphrasquad — auditoria do catalogo canonico (issue #23)
 *
 * Uso:
 *   node scripts/check-catalog.mjs           # valida site.json, videos.json e reactions-by-song.json
 *   node scripts/check-catalog.mjs --dist    # valida tambem as paginas e capas geradas em dist/
 *
 * Sai com codigo 1 quando o catalogo esta inconsistente.
 */
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { catalogSummary, validateCatalog } from './lib/catalog.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = new Set(process.argv.slice(2));
const checkDist = args.has('--dist');

function readJson(relative) {
  return JSON.parse(readFileSync(join(ROOT, relative), 'utf8'));
}

function main() {
  const site = readJson('data/site.json');
  const videos = readJson('data/videos.json');
  const reactions = readJson('data/reactions-by-song.json');

  const result = validateCatalog({ site, videos, reactions });
  const errors = [...result.errors];

  if (checkDist) {
    for (const song of site.songs || []) {
      const page = join(ROOT, 'dist', song.key + '.html');
      if (!existsSync(page)) errors.push('pagina ausente: dist/' + song.key + '.html');
      const cover = join(ROOT, 'src', 'assets', 'covers', song.id + '.jpg');
      if (!existsSync(cover)) errors.push('capa ausente: src/assets/covers/' + song.id + '.jpg');
    }
  }

  const rows = catalogSummary({ site, reactions });
  console.log('key                     id            views      reactions  publish');
  for (const row of rows) {
    console.log(
      String(row.key).padEnd(23) + ' ' +
      String(row.id).padEnd(13) + ' ' +
      String(row.views).padEnd(10) + ' ' +
      String(row.reactions).padEnd(10) + ' ' +
      String(row.publish || '').slice(0, 10)
    );
  }
  console.log('total: ' + rows.length + ' musicas, ' + result.expectedTotals.views + ' views, ' + result.expectedTotals.reactions + ' reactions');

  if (result.warnings.length) {
    console.log('\navisos:');
    for (const warning of result.warnings) console.log(' - ' + warning);
  }

  if (errors.length) {
    console.error('\nerros:');
    for (const error of errors) console.error(' - ' + error);
    process.exit(1);
  }

  console.log('\ncatalogo consistente' + (checkDist ? ' (paginas e capas conferidas)' : ''));
}

main();
