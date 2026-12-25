import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

test('admin.html nao exibe acoes modificadoras ou removedoras e suporta login por WhatsApp', () => {
  const html = readFileSync(new URL('../server/admin.html', import.meta.url), 'utf8');

  // Nao pode ter botoes de excluir, ocultar, restaurar ou remover
  assert.doesNotMatch(html, /'Excluir'/);
  assert.doesNotMatch(html, /'Ocultar'/);
  assert.doesNotMatch(html, /'Remover'/);
  assert.doesNotMatch(html, /'Restaurar'/);
  assert.doesNotMatch(html, /\/api\/admin\/comments\/'\s*\+/);
  assert.doesNotMatch(html, /\/api\/admin\/forum\/moderate/);

  // Mantem apenas aprovacao/rejeicao e visualizacao
  assert.match(html, /'Aprovar'/);
  assert.match(html, /'Rejeitar'/);
  assert.match(html, /Marcar analisada/);
  assert.match(html, /Descartar denúncia/);

  // Login por codigo WhatsApp direto no painel + suporte ao papel reviewer
  assert.match(html, /\/api\/2fa\/code\/send/);
  assert.match(html, /\/api\/2fa\/code\/enter/);
  assert.match(html, /role === 'reviewer'/);
});

test('server/index.ts restringe reviewer a visualizacao e aprovacao/rejeicao', () => {
  const src = readFileSync(new URL('../server/index.ts', import.meta.url), 'utf8');
  assert.match(src, /isPanelRole\(session\.user\.role\)/);
  assert.match(src, /const denyReviewer = \(\) => sendJSON\(res, 403/);
  assert.match(src, /body\.action !== 'approve' && body\.action !== 'reject'/);
  assert.match(src, /body\.action !== 'review' && body\.action !== 'dismiss'/);
  assert.match(src, /body\.role !== 'reviewer'/);
});
