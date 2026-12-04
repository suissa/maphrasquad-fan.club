import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('public MaphraGrowthz surfaces do not expose legacy product names', async () => {
  const files = [
    'src/assets/perfil.html',
    'docs/karma-system.md',
    'README.md'
  ];
  for (const path of files) {
    const content = await readFile(path, 'utf8');
    assert.doesNotMatch(content, /\bKarma\b|\bCultivo\b/, path);
  }
  const docs = await readFile('docs/karma-system.md', 'utf8');
  assert.match(docs, /MaphraGrowthz/);
  assert.match(docs, /legado técnico/i);
});
