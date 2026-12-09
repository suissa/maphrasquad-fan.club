/**
 * Perfil do usuário: link do menu, endereço antigo e `dist/` fora do git.
 *
 * Três regressões medidas em produção depois do site em React:
 *
 *  1. o menu "Meu perfil" apontava para `/u/<nick>/`, rota que o app não
 *     renderiza, então o dono do site caía no "Page not found" ao clicar no
 *     próprio perfil — a rota de verdade é `/profile/<nick>/`;
 *  2. `/<nick>/` (endereço divulgado) e `/u/<nick>/` não chegavam no perfil;
 *  3. `dist/` continuava versionado (118 arquivos do gerador antigo), e todo
 *     `git reset --hard` devolvia HTML velho por cima do build do React.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const raiz = resolve(import.meta.dirname, '..');

async function ler(caminho) {
  return readFile(resolve(raiz, caminho), 'utf8');
}

test('o menu aponta para a rota que o app renderiza', async () => {
  const fonte = await ler('web/src/components/HeaderActions.tsx');
  assert.equal(fonte.includes('/u/${'), false, 'o menu não pode montar `/u/<nick>/`');
  assert.match(fonte, /`\/profile\/\$\{encodeURIComponent\(user\.nick\)\}\/`/);
});

test('o servidor manda `/u/<nick>/` e `/<nick>/` para `/profile/<nick>/`', async () => {
  const fonte = await ler('server/index.ts');
  const bloco = fonte.slice(fonte.indexOf('/u/<nick>/` foi o endereco'), fonte.indexOf('const filePath = normalize'));
  assert.match(bloco, /\^\\\/u\\\/\[a-z0-9\]/, 'deve reconhecer /u/<nick>/');
  assert.match(bloco, /'\/profile' \+ nickPath\.slice\(2\) \+ '\/'/, '/u/<nick>/ vira 301 para o perfil');
  assert.match(bloco, /stmtNickOwner\.get\(nick\)/, 'o perfil só redireciona quando o nick existe');
  assert.match(bloco, /'\/profile\/' \+ nick \+ '\/'/, '/<nick>/ vira 301 para o perfil');
});

test('`dist/`, `web/dist/` e `web/data/` ficam fora do git', async () => {
  const ignorado = await ler('.gitignore');
  assert.match(ignorado, /^dist\/$/m, '.gitignore precisa listar dist/');
  assert.match(ignorado, /^web\/dist\/$/m, '.gitignore precisa listar web/dist/');
  assert.match(ignorado, /^web\/data\/$/m, '.gitignore precisa listar web/data/');
  let versionados = '';
  try {
    versionados = execFileSync('git', ['ls-files', 'dist', 'web/dist', 'web/data'], {
      cwd: raiz,
      encoding: 'utf8',
    });
  } catch {
    return; // sem git no ambiente: a checagem do .gitignore já vale
  }
  assert.equal(
    versionados.trim(),
    '',
    'nenhum arquivo gerado (dist, web/dist, web/data) pode estar versionado',
  );
});
