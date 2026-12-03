const { describe, it, before, after } = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');

const OneConfig = require('../src/index');

describe('@purecore/one-config-4-all - Auto-discovery Scanner', () => {
  let tempProjectDir;
  let tempPackageDir;

  before(() => {
    // Cria uma estrutura simulada de projeto:
    // tempProject/
    //   ├── purecore-one-config-4-all/ (pacote)
    //   ├── service-a/
    //   │   ├── .env
    //   │   └── config.yml
    //   ├── service-b/
    //   │   ├── .env.local
    //   │   ├── settings.yaml
    //   │   └── docker-compose.yml  <-- DEVE SER IGNORADO
    //   │   └── docker-compose.dev.yaml <-- DEVE SER IGNORADO
    //   ├── node_modules/           <-- DEVE SER IGNORADO
    //   │   └── ignored.yml
    //   └── docker-compose.yaml     <-- DEVE SER IGNORADO
    tempProjectDir = fs.mkdtempSync(path.join(os.tmpdir(), 'one-config-test-project-'));
    tempPackageDir = path.join(tempProjectDir, 'purecore-one-config-4-all');
    fs.mkdirSync(tempPackageDir, { recursive: true });

    // Service A
    const serviceADir = path.join(tempProjectDir, 'service-a');
    fs.mkdirSync(serviceADir, { recursive: true });
    fs.writeFileSync(path.join(serviceADir, '.env'), 'SERVICE_A_PORT=8081\nSERVICE_A_KEY=secret-a\n', 'utf8');
    fs.writeFileSync(path.join(serviceADir, 'config.yml'), 'serviceA:\n  active: true\n  name: "ServiceAlpha"\n', 'utf8');

    // Service B
    const serviceBDir = path.join(tempProjectDir, 'service-b');
    fs.mkdirSync(serviceBDir, { recursive: true });
    fs.writeFileSync(path.join(serviceBDir, '.env.local'), 'SERVICE_B_PORT=8082\n', 'utf8');
    fs.writeFileSync(path.join(serviceBDir, 'settings.yaml'), 'serviceB:\n  cache: redis\n  timeout: 5000\n', 'utf8');
    fs.writeFileSync(path.join(serviceBDir, 'docker-compose.yml'), 'version: "3"\nservices:\n  redis:\n    image: redis\n', 'utf8');
    fs.writeFileSync(path.join(serviceBDir, 'docker-compose.dev.yaml'), 'version: "3"\n', 'utf8');

    // Root docker-compose
    fs.writeFileSync(path.join(tempProjectDir, 'docker-compose.yaml'), 'version: "3"\n', 'utf8');

    // node_modules ignorado
    const nodeModulesDir = path.join(tempProjectDir, 'node_modules');
    fs.mkdirSync(nodeModulesDir, { recursive: true });
    fs.writeFileSync(path.join(nodeModulesDir, 'ignored.yml'), 'shouldNotLoad: true\n', 'utf8');
  });

  after(() => {
    if (fs.existsSync(tempProjectDir)) {
      fs.rmSync(tempProjectDir, { recursive: true, force: true });
    }
    delete process.env.SERVICE_A_PORT;
    delete process.env.SERVICE_A_KEY;
    delete process.env.SERVICE_B_PORT;
  });

  it('scanProject deve subir 1 pasta a partir do pacote e varrer todo o projeto', () => {
    const scanResult = OneConfig.scanProject({ rootDir: tempProjectDir });

    assert.strictEqual(scanResult.rootDir, tempProjectDir);

    // Deve achar os 2 arquivos .env
    const envBaseNames = scanResult.envFiles.map(f => path.basename(f)).sort();
    assert.deepStrictEqual(envBaseNames, ['.env', '.env.local']);

    // Deve achar apenas os YAMLs legítimos (config.yml e settings.yaml)
    const yamlBaseNames = scanResult.yamlFiles.map(f => path.basename(f)).sort();
    assert.deepStrictEqual(yamlBaseNames, ['config.yml', 'settings.yaml']);

    // NENHUM docker-compose pode ter entrado
    for (const yamlPath of scanResult.yamlFiles) {
      assert.strictEqual(yamlPath.toLowerCase().includes('docker-compose'), false, `docker-compose não deve ser incluído: ${yamlPath}`);
    }

    // Nada de node_modules
    for (const file of [...scanResult.envFiles, ...scanResult.yamlFiles]) {
      assert.strictEqual(file.includes('node_modules'), false, `node_modules não deve ser incluído: ${file}`);
    }
  });

  it('loadProjectConfig deve importar e mesclar todos os .env e .yml', () => {
    const result = OneConfig.loadProjectConfig({
      rootDir: tempProjectDir,
      asGlobal: false
    });

    // Variáveis de ambiente
    assert.strictEqual(result.envLoaded.SERVICE_A_PORT, '8081');
    assert.strictEqual(result.envLoaded.SERVICE_A_KEY, 'secret-a');
    assert.strictEqual(result.envLoaded.SERVICE_B_PORT, '8082');

    assert.strictEqual(process.env.SERVICE_A_PORT, '8081');
    assert.strictEqual(process.env.SERVICE_A_KEY, 'secret-a');
    assert.strictEqual(process.env.SERVICE_B_PORT, '8082');

    // Configurações YAML mescladas
    assert.strictEqual(result.all.serviceA.active, true);
    assert.strictEqual(result.all.serviceA.name, 'ServiceAlpha');
    assert.strictEqual(result.all.serviceB.cache, 'redis');
    assert.strictEqual(result.all.serviceB.timeout, 5000);

    // docker-compose e node_modules não poluem o objeto
    assert.strictEqual(result.all.version, undefined);
    assert.strictEqual(result.all.services, undefined);
    assert.strictEqual(result.all.shouldNotLoad, undefined);
  });

  it('resolveProjectRoot deve resolver o diretório pai (sobe 1 pasta)', () => {
    const resolved = OneConfig.resolveProjectRoot(tempPackageDir);
    assert.strictEqual(resolved, tempProjectDir);
  });
});
