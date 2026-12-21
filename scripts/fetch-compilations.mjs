#!/usr/bin/env node
/**
 * maphrasquad — coleta e valida as compilacoes de reactions (issue #24)
 *
 * Uso:
 *   node scripts/fetch-compilations.mjs            # coleta dos candidatos e reescreve data/reaction-compilations.json
 *   node scripts/fetch-compilations.mjs --offline  # recompoe o catalogo a partir do que ja esta no arquivo (sem rede)
 *   node scripts/fetch-compilations.mjs --check    # so valida o catalogo e os candidatos (sem rede, sem escrita)
 *
 * Regra de inclusao: o titulo precisa seguir MAPHRA's "{musica} ({banda} Vocal Cover)".
 * Canal oficial da MAPHRA nunca entra. O catalogo sai ordenado por data e sem duplicidade.
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  canonicalUrl,
  canonicalVideoId,
  dedupeCompilations,
  normalizeCompilation,
  sortCompilations,
  validateCatalog
} from './lib/compilations.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const CATALOG = join(ROOT, 'data', 'reaction-compilations.json');
const CANDIDATES = join(ROOT, 'data', 'compilation-candidates.json');
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';
const RETRY_DELAY_MS = 700;

const args = new Set(process.argv.slice(2));
const checkOnly = args.has('--check');
const offline = args.has('--offline') || checkOnly;

function readJson(path, fallback) {
  if (!existsSync(path)) return fallback;
  return JSON.parse(readFileSync(path, 'utf8'));
}

function sleep(ms) {
  return new Promise((done) => setTimeout(done, ms));
}

async function get(url, attempts = 2) {
  let lastError;
  for (let i = 0; i < attempts; i += 1) {
    try {
      const response = await fetch(url, { headers: { 'user-agent': UA, 'accept-language': 'en-US,en;q=0.9' } });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      return await response.text();
    } catch (error) {
      lastError = error;
      if (i + 1 < attempts) await sleep(RETRY_DELAY_MS);
    }
  }
  throw lastError;
}

async function fetchMeta(id) {
  const oembedUrl = 'https://www.youtube.com/oembed?url=' + encodeURIComponent(canonicalUrl(id)) + '&format=json';
  const meta = JSON.parse(await get(oembedUrl));
  let publishedAt = '';
  try {
    const page = await get('https://www.youtube.com/watch?v=' + id, 1);
    const match = page.match(/"publishDate":"([^"]+)"/) || page.match(/"uploadDate":"([^"]+)"/);
    if (match) publishedAt = match[1];
  } catch {
    // a data e opcional: o catalogo funciona sem ela
  }
  return {
    id,
    title: meta.title,
    channel: meta.author_name,
    channelUrl: meta.author_url,
    publishedAt
  };
}

function candidateIds(raw, errors) {
  const list = Array.isArray(raw) ? raw : raw && Array.isArray(raw.ids) ? raw.ids : [];
  const ids = [];
  for (const entry of list) {
    const id = canonicalVideoId(typeof entry === 'string' ? entry : entry && (entry.id || entry.url));
    if (!id) {
      errors.push('candidato invalido: ' + JSON.stringify(entry));
      continue;
    }
    ids.push(id);
  }
  return ids;
}

async function main() {
  const existing = readJson(CATALOG, []);
  const errors = [];
  const rawCandidates = readJson(CANDIDATES, []);
  const ids = candidateIds(rawCandidates, errors);
  const manualEntries = !Array.isArray(rawCandidates) && rawCandidates && Array.isArray(rawCandidates.manual)
    ? rawCandidates.manual
    : [];

  if (!ids.length) {
    console.error('nenhum candidato em data/compilation-candidates.json');
    process.exit(1);
  }

  const byId = new Map(existing.filter((v) => v && v.id).map((v) => [v.id, v]));
  const collected = [];

  for (const id of ids) {
    const previous = byId.get(id);
    if (offline) {
      if (!previous) {
        errors.push(id + ': sem registro anterior no catalogo (modo offline)');
        continue;
      }
      const rebuilt = normalizeCompilation(previous);
      if (!rebuilt) {
        errors.push(id + ': registro do catalogo nao passa na regra estrita');
        continue;
      }
      collected.push(rebuilt);
      continue;
    }
    try {
      const meta = await fetchMeta(id);
      const record = normalizeCompilation({ ...meta, publishedAt: meta.publishedAt || (previous && previous.publishedAt) });
      if (!record) {
        errors.push(id + ': "' + meta.title + '" nao segue o padrao de compilacao (ignorado)');
        continue;
      }
      collected.push(record);
      console.log('ok  ' + record.id + '  ' + record.song + ' / ' + record.band + '  (' + record.channel + ')');
      await sleep(400);
    } catch (error) {
      if (previous) {
        const kept = normalizeCompilation(previous);
        if (kept) {
          collected.push(kept);
          console.warn('aviso ' + id + ': falha na coleta (' + error.message + '), mantido o registro anterior');
          continue;
        }
      }
      errors.push(id + ': falha na coleta (' + error.message + ')');
    }
  }

  for (const entry of manualEntries) {
    const record = normalizeCompilation({ ...entry, manual: true });
    if (!record) {
      errors.push('excecao manual invalida: ' + JSON.stringify(entry));
      continue;
    }
    collected.push(record);
    if (!checkOnly) {
      console.log('ok* ' + record.id + '  ' + record.song + ' / ' + record.band + '  (' + record.channel + ', manual)');
    }
  }

  const catalog = sortCompilations(dedupeCompilations(collected));
  const validation = validateCatalog(catalog);
  errors.push(...validation.errors);

  if (errors.length) {
    console.error('problemas encontrados:');
    for (const error of errors) console.error(' - ' + error);
  }

  if (checkOnly) {
    if (!errors.length) console.log('catalogo valido: ' + catalog.length + ' compilacoes');
    process.exit(errors.length ? 1 : 0);
  }

  writeFileSync(CATALOG, JSON.stringify(catalog, null, 2) + '\n');
  console.log('catalogo gravado: ' + catalog.length + ' compilacoes em data/reaction-compilations.json');
  process.exit(errors.length ? 1 : 0);
}

main().catch((error) => {
  console.error('falha inesperada:', error);
  process.exit(1);
});
