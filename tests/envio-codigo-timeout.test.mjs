/**
 * O envio do código pelo WhatsApp não pode ser abortado antes da evolution-go.
 *
 * Em produção o primeiro envio para um número novo levou 7,6s: a evolution-go
 * valida o contato e troca o JID pelo LID antes de mandar. O cliente da API
 * desistia em 5s, então a mensagem chegava no celular e a tela dizia que o envio
 * falhou — o dono do site leu isso como "o WhatsApp não está funcionando".
 *
 * Este teste trava as três partes do conserto:
 *
 *  1. o limite de tempo padrão é folgado (>= 20s) e continua configurável;
 *  2. o estouro de tempo vira um erro próprio (`whatsapp sem resposta`);
 *  3. a rota responde 504 com texto que avisa que o código pode ter chegado.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const raiz = resolve(import.meta.dirname, '..');

const fonte = await readFile(resolve(raiz, 'server/index.ts'), 'utf8');

test('o limite do envio é configurável e o padrão não aborta cedo', () => {
  const achado = /EVOLUTION_GO_TIMEOUT_MS\s*\|\|\s*(\d+)/.exec(fonte);
  assert.ok(achado, 'o limite deve continuar configurável por EVOLUTION_GO_TIMEOUT_MS');
  const padrao = Number(achado[1]);
  assert.ok(padrao >= 20000, `o padrão de ${padrao}ms é curto: a evolution-go já levou 7600ms`);
});

test('estouro de tempo tem erro próprio, não confunde com número inválido', () => {
  assert.match(fonte, /TimeoutError/, 'deve reconhecer o abort por tempo');
  assert.match(fonte, /whatsapp sem resposta/, 'deve ter um erro próprio para o envio sem resposta');
  assert.match(fonte, /status === 'numero sem whatsapp'|=== 'numero sem whatsapp'/, 'número inválido continua com erro próprio');
});

test('a rota responde 504 avisando que o código pode ter chegado', () => {
  const trecho = fonte.slice(fonte.indexOf('whatsapp sem resposta', fonte.indexOf('codigo nao enviado')));
  assert.match(trecho, /sendJSON\(\s*res,\s*504/, 'o envio sem resposta deve responder 504');
  assert.match(trecho, /se o codigo chegou, use-o/i, 'a mensagem deve dizer que o código pode ter chegado');
});

test('a tela não fala mais em link ao pedir o código', async () => {
  const i18n = await readFile(resolve(raiz, 'web/src/lib/i18n.ts'), 'utf8');
  const linha = /'account\.err\.sendFailed':\s*'([^']+)'/.exec(i18n);
  assert.ok(linha, 'a chave account.err.sendFailed deve existir');
  assert.equal(/link/i.test(linha[1]), false, 'a mensagem de falha no envio não pode falar em link');
  assert.match(i18n, /'account\.err\.sendSlow'/, 'a tela precisa de texto para o envio que demorou');
});
