/**
 * Link antigo de musica (`/doomed/`, `/silence/`) tem que continuar vivo.
 *
 * Regressão medida em produção depois do deploy do site em React: o site antigo
 * tinha uma pagina por musica (`dist/doomed.html`, `dist/silence.html`, ...) e o
 * app agrupa as reacoes em `/cover/<artista>-<musica>/`. Somado ao 404 de
 * verdade, esses links indexados passaram a responder 404.
 *
 * O teste lê a fonte do servidor (sem subir nada): garante o mapa por sufixo, a
 * leitura da pasta `cover/` (pasta com index.html, nao so arquivo solto) e o 301
 * aplicado antes do 404.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const raiz = resolve(import.meta.dirname, '..');
const fonte = await readFile(resolve(raiz, 'server/index.ts'), 'utf8');

/** Trecho da funcao que casa o slug antigo com a chave do cover. */
const mapa = fonte.slice(
  fonte.indexOf('function coverDAMusica'),
  fonte.indexOf('async function serveStatic'),
);
/** Trecho do serveStatic que responde 404. */
const finalDaRota = fonte.slice(fonte.indexOf('if (arquivo === null) {'));

test('o slug antigo casa com a chave do cover pelo fim do nome', () => {
  assert.ok(mapa.length > 0, 'coverDAMusica precisa existir');
  assert.match(mapa, /endsWith\('-' \+ alvo\)/, 'a comparacao e por sufixo da musica');
  assert.match(mapa, /replace\(\/_\/g, '-'\)/, 'hifen e sublinhado contam igual');
});

test('as chaves de cover saem da pasta, aceitando pasta com index.html', () => {
  const scan = fonte.slice(fonte.indexOf('function chavesDeCover'), fonte.indexOf('function coverDAMusica'));
  assert.match(scan, /readdirSync/, 'precisa ler a pasta cover');
  assert.match(scan, /join\(pasta, entrada, 'index\.html'\)/, 'pasta com index.html tambem e rota');
});

test('pagina antiga de musica redireciona antes de responder 404', () => {
  const mapaNa404 = finalDaRota.indexOf('destinoDePaginaAntiga(rel)');
  const naoEncontrada = finalDaRota.indexOf("resolveArquivo('/404.html')");
  assert.ok(mapaNa404 > -1, 'o 404 precisa consultar o mapa de paginas antigas');
  assert.ok(naoEncontrada > mapaNa404, 'o 301 vem antes do corpo 404');
});
