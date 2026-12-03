const { describe, it } = require('node:test');
const assert = require('node:assert');
const path = require('node:path');
const os = require('node:os');
const fs = require('node:fs');

const OneConfigDist = require('../dist/one-config-4-all');

describe('Standalone Single Build (dist/one-config-4-all.js)', () => {
  it('deve exportar todas as funções principais no bundle standalone', () => {
    assert.strictEqual(typeof OneConfigDist.scanProject, 'function');
    assert.strictEqual(typeof OneConfigDist.loadProjectConfig, 'function');
    assert.strictEqual(typeof OneConfigDist.loadEnv, 'function');
    assert.strictEqual(typeof OneConfigDist.loadYaml, 'function');
    assert.strictEqual(typeof OneConfigDist.parseYaml, 'function');
    assert.strictEqual(typeof OneConfigDist.deepMerge, 'function');
    assert.strictEqual(typeof OneConfigDist.getConfig, 'function');
    assert.strictEqual(typeof OneConfigDist.loadConfig, 'function');
  });

  it('deve funcionar quando copiado de forma completamente isolada', () => {
    const tempIsolatedDir = fs.mkdtempSync(path.join(os.tmpdir(), 'isolated-one-config-'));
    const copiedBundle = path.join(tempIsolatedDir, 'one-config-4-all.js');
    fs.copyFileSync(path.resolve(__dirname, '../dist/one-config-4-all.js'), copiedBundle);

    const isolatedModule = require(copiedBundle);
    const parsed = isolatedModule.parseYaml('service:\n  name: isolated\n  port: 8080\n');

    assert.strictEqual(parsed.service.name, 'isolated');
    assert.strictEqual(parsed.service.port, 8080);

    fs.rmSync(tempIsolatedDir, { recursive: true, force: true });
  });
});
