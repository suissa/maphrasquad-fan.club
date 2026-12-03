const { describe, it } = require('node:test');
const assert = require('node:assert');
const OneConfig = require('../src/index');

describe('@purecore/one-config-4-all - Core Functions', () => {
  describe('parseYaml()', () => {
    it('deve converter YAML para objeto JavaScript com tipos corretos', () => {
      const yaml = `
app:
  name: "OneConfig"
  port: 9000
  enabled: true
list:
  - item1
  - item2
`;
      const parsed = OneConfig.parseYaml(yaml);
      assert.strictEqual(parsed.app.name, 'OneConfig');
      assert.strictEqual(parsed.app.port, 9000);
      assert.strictEqual(parsed.app.enabled, true);
      assert.deepStrictEqual(parsed.list, ['item1', 'item2']);
    });
  });

  describe('deepMerge()', () => {
    it('deve mesclar objetos sem perder chaves aninhadas', () => {
      const a = { x: { y: 1, z: 2 } };
      const b = { x: { z: 3, w: 4 } };
      const merged = OneConfig.deepMerge({}, a, b);

      assert.strictEqual(merged.x.y, 1);
      assert.strictEqual(merged.x.z, 3);
      assert.strictEqual(merged.x.w, 4);
    });
  });

  describe('getConfig()', () => {
    it('deve acessar propriedades com notação ponto', () => {
      const obj = { server: { port: 3000 } };
      assert.strictEqual(OneConfig.getConfig('server.port', 80, obj), 3000);
      assert.strictEqual(OneConfig.getConfig('server.missing', 80, obj), 80);
    });
  });
});
