#!/usr/bin/env node
/**
 * Script de Build Standalone para @purecore/one-config-4-all
 * Gera 1 build único autocontido em dist/one-config-4-all.js (Zero Dependencies)
 * além de variantes ESM, CJS e definições de tipos TypeScript.
 */

const fs = require('fs');
const path = require('path');

const packageRoot = path.resolve(__dirname, '..');
const pkg = JSON.parse(fs.readFileSync(path.join(packageRoot, 'package.json'), 'utf8'));
const distDir = path.join(packageRoot, 'dist');
const srcFile = path.join(packageRoot, 'src', 'index.js');

console.log(`\n🚀 [One-Config-4-All Build] Iniciando build v${pkg.version}...`);

// Garantir diretório dist limpo
if (fs.existsSync(distDir)) {
  fs.rmSync(distDir, { recursive: true, force: true });
}
fs.mkdirSync(distDir, { recursive: true });

const srcContent = fs.readFileSync(srcFile, 'utf8');

const banner = `/**
 * @purecore/one-config-4-all v${pkg.version}
 * ${pkg.description.replace(/^>\s*/, '')}
 * 
 * Standalone Single Build - Zero Dependencies
 * Author: ${pkg.author}
 * License: ${pkg.license}
 * 
 * Este arquivo é 100% autocontido. Pode ser copiado e utilizado diretamente
 * em qualquer projeto Node.js sem necessidade de outros arquivos ou dependências.
 */
`;

// 1. Gerar dist/one-config-4-all.js (Universal / CommonJS Standalone)
const cliExecutionBlock = `
// Execução direta via CLI para inspeção rápida
if (typeof require !== 'undefined' && typeof module !== 'undefined' && require.main === module) {
  console.log('@purecore/one-config-4-all v${pkg.version} (Standalone Build Único)');
  console.log('Zero Dependencies - Auto-discovery ativado.');
  console.log('Funções disponíveis:', Object.keys(OneConfig4All).join(', '));
}
`;

const universalCjsContent = `${banner}
${srcContent}
${cliExecutionBlock}
`;

const mainJsPath = path.join(distDir, 'one-config-4-all.js');
fs.writeFileSync(mainJsPath, universalCjsContent, 'utf8');

// 2. Gerar dist/one-config-4-all.cjs (CommonJS explícito)
const mainCjsPath = path.join(distDir, 'one-config-4-all.cjs');
fs.writeFileSync(mainCjsPath, universalCjsContent, 'utf8');

// 3. Gerar dist/index.js (Entrypoint padrão para pacotes CJS)
const indexJsPath = path.join(distDir, 'index.js');
fs.writeFileSync(indexJsPath, `${banner}\nmodule.exports = require('./one-config-4-all.js');\n`, 'utf8');

// 4. Gerar dist/one-config-4-all.mjs (ES Modules nativo)
const esmContent = `${banner}
import fs from 'node:fs';
import path from 'node:path';

${srcContent
  .replace(/const fs = require\('fs'\);/, '// fs importado via ESM')
  .replace(/const path = require\('path'\);/, '// path importado via ESM')
  .replace(/module\.exports = OneConfig4All;[\s\S]*$/, '')
}

export {
  scanProject,
  loadProjectConfig,
  resolveProjectRoot,
  loadEnv,
  parseYaml,
  parseValue,
  loadYaml,
  loadJson,
  deepMerge,
  getConfig,
  loadConfig,
  loadGlobalConfig
};

export default OneConfig4All;
`;

const mainMjsPath = path.join(distDir, 'one-config-4-all.mjs');
fs.writeFileSync(mainMjsPath, esmContent, 'utf8');

// 5. Gerar dist/one-config-4-all.d.ts e dist/index.d.ts (Tipos TypeScript)
const dtsContent = `/**
 * @purecore/one-config-4-all v${pkg.version}
 * Definições de Tipos TypeScript para o One-Config-4-All Standalone
 */

export interface ScanResult {
  rootDir: string;
  envFiles: string[];
  yamlFiles: string[];
}

export interface ScanOptions {
  rootDir?: string;
  fromDir?: string;
  ignoredDirs?: Set<string>;
}

export interface ProjectConfigOptions {
  rootDir?: string;
  fromDir?: string;
  defaults?: Record<string, any>;
  asGlobal?: boolean;
  overrideEnv?: boolean;
}

export interface ConfigOptions {
  autoScan?: boolean;
  envPath?: string | string[] | false;
  yamlPath?: string | false;
  jsonPath?: string | false;
  defaults?: Record<string, any>;
  asGlobal?: boolean;
}

export interface ProjectConfigResult {
  env: NodeJS.ProcessEnv;
  envLoaded: Record<string, string>;
  scannedFiles: ScanResult;
  yaml: Record<string, any>;
  all: Record<string, any>;
}

export declare function scanProject(options?: ScanOptions): ScanResult;
export declare function loadProjectConfig(options?: ProjectConfigOptions): ProjectConfigResult;
export declare function resolveProjectRoot(fromDir?: string): string;

export declare function parseValue(value: string): string | number | boolean | null | undefined;
export declare function loadEnv(filePath?: string | string[], override?: boolean): Record<string, string>;
export declare function parseYaml(yamlString: string): Record<string, any>;
export declare function loadYaml(filePath: string): Record<string, any> | null;
export declare function loadJson(filePath: string): Record<string, any> | null;
export declare function deepMerge<T extends Record<string, any>>(target: T, ...sources: Record<string, any>[]): T;
export declare function getConfig<T = any>(keyPath: string, defaultValue?: T, source?: Record<string, any>): T;
export declare function loadConfig(options?: ConfigOptions): any;
export declare function loadGlobalConfig(options?: ProjectConfigOptions): ProjectConfigResult;

export interface OneConfig4AllInstance {
  scanProject: typeof scanProject;
  loadProjectConfig: typeof loadProjectConfig;
  resolveProjectRoot: typeof resolveProjectRoot;
  loadEnv: typeof loadEnv;
  parseYaml: typeof parseYaml;
  parseValue: typeof parseValue;
  loadYaml: typeof loadYaml;
  loadJson: typeof loadJson;
  deepMerge: typeof deepMerge;
  getConfig: typeof getConfig;
  loadConfig: typeof loadConfig;
  loadGlobalConfig: typeof loadGlobalConfig;
}

declare const OneConfig4All: OneConfig4AllInstance;
export default OneConfig4All;
`;

fs.writeFileSync(path.join(distDir, 'one-config-4-all.d.ts'), dtsContent, 'utf8');
fs.writeFileSync(path.join(distDir, 'index.d.ts'), dtsContent, 'utf8');

// 6. Aliases para compatibilidade retroativa com 'configify'
fs.writeFileSync(path.join(distDir, 'configify.js'), `${banner}\nmodule.exports = require('./one-config-4-all.js');\n`, 'utf8');
fs.writeFileSync(path.join(distDir, 'configify.cjs'), `${banner}\nmodule.exports = require('./one-config-4-all.js');\n`, 'utf8');
fs.writeFileSync(path.join(distDir, 'configify.mjs'), `export * from './one-config-4-all.mjs';\nexport { default } from './one-config-4-all.mjs';\n`, 'utf8');
fs.writeFileSync(path.join(distDir, 'configify.d.ts'), `export * from './one-config-4-all';\nexport { default } from './one-config-4-all';\n`, 'utf8');

console.log('✅ Build concluído com sucesso!');
console.log('📦 Arquivos gerados em dist/:');

const distFiles = fs.readdirSync(distDir);
distFiles.forEach(file => {
  const stats = fs.statSync(path.join(distDir, file));
  const sizeKb = (stats.size / 1024).toFixed(2);
  console.log(`   • ${file.padEnd(24)} (${sizeKb} KB)`);
});
