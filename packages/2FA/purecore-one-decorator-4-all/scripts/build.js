#!/usr/bin/env node
/**
 * Script de Build Standalone para @purecore/one-decorator-4-all
 * Gera 1 build único autocontido em dist/index.js (Zero Dependencies)
 * além de variantes ESM e definições de tipos TypeScript.
 */

const fs = require('fs');
const path = require('path');

const packageRoot = path.resolve(__dirname, '..');
const pkg = JSON.parse(fs.readFileSync(path.join(packageRoot, 'package.json'), 'utf8'));
const distDir = path.join(packageRoot, 'dist');
const srcFile = path.join(packageRoot, 'src', 'index.js');

console.log(`\n🚀 [One-Decorator-4-All Build] Iniciando build v${pkg.version}...`);

if (fs.existsSync(distDir)) {
  fs.rmSync(distDir, { recursive: true, force: true });
}
fs.mkdirSync(distDir, { recursive: true });

const srcContent = fs.readFileSync(srcFile, 'utf8');

const banner = `/**
 * @purecore/one-decorator-4-all v${pkg.version}
 * ${pkg.description}
 * 
 * Standalone Single Build - Zero Dependencies
 * Author: ${pkg.author}
 * License: ${pkg.license}
 * 
 * Este arquivo é 100% autocontido e não requer nenhuma dependência externa.
 */
`;

// 1. Gerar dist/index.js (CommonJS Standalone)
const indexJsContent = `${banner}\n${srcContent}\n`;
fs.writeFileSync(path.join(distDir, 'index.js'), indexJsContent, 'utf8');

// 2. Gerar dist/one-decorator-4-all.js
fs.writeFileSync(path.join(distDir, 'one-decorator-4-all.js'), indexJsContent, 'utf8');

// 3. Gerar dist/index.mjs (ESM)
const esmContent = `${banner}
${srcContent.replace(/module\.exports\s*=\s*\{[\s\S]*\};/, '')}

export {
  createHandlerDecorator,
  wrapHandler,
  CSPGuard,
  COEPGuard,
  COOPGuard,
  CORPGuard,
  OriginAgentClusterGuard,
  ReferrerPolicyGuard,
  HSTSGuard,
  XContentTypeOptionsGuard,
  XDNSPrefetchControlGuard,
  XDownloadOptionsGuard,
  XFrameOptionsGuard,
  XPermittedCrossDomainPoliciesGuard,
  XPoweredByGuard,
  XXSSProtectionGuard,
  HelmetGuard,
  CORSGuard,
  XSSGuard,
  CSRFGuard,
  AuthJWTGuard,
  AuthExpressGuard,
  IdempotentGuard,
  CircuitBreaker,
  Timeout,
  Retry,
  Failover,
  PerformanceTimer,
  CQRS,
  SmartCache,
  Logs,
  Metrics,
  TraceSpan,
  Catch,
  CatchHttpErrors,
  CatchValidationErrors,
  PresetDecoratorFactory,
  createPreset,
  combinePresets,
  MyChappieSentinel
};

export default {
  createHandlerDecorator,
  wrapHandler,
  CSPGuard,
  COEPGuard,
  COOPGuard,
  CORPGuard,
  OriginAgentClusterGuard,
  ReferrerPolicyGuard,
  HSTSGuard,
  XContentTypeOptionsGuard,
  XDNSPrefetchControlGuard,
  XDownloadOptionsGuard,
  XFrameOptionsGuard,
  XPermittedCrossDomainPoliciesGuard,
  XPoweredByGuard,
  XXSSProtectionGuard,
  HelmetGuard,
  CORSGuard,
  XSSGuard,
  CSRFGuard,
  AuthJWTGuard,
  AuthExpressGuard,
  IdempotentGuard,
  CircuitBreaker,
  Timeout,
  Retry,
  Failover,
  PerformanceTimer,
  CQRS,
  SmartCache,
  Logs,
  Metrics,
  TraceSpan,
  Catch,
  CatchHttpErrors,
  CatchValidationErrors,
  PresetDecoratorFactory,
  createPreset,
  combinePresets,
  MyChappieSentinel
};
`;
fs.writeFileSync(path.join(distDir, 'index.mjs'), esmContent, 'utf8');

// 4. Gerar dist/index.d.ts (TypeScript definitions)
const dtsContent = `/**
 * @purecore/one-decorator-4-all v${pkg.version}
 * Definições TypeScript para o One-Decorator-4-All Standalone
 */

export type RequestHandler = (req: any, res: any, next?: any) => any;
export type DecoratorFunction = (targetOrValue: any, propertyKeyOrContext?: any, descriptor?: any) => any;

export declare function createHandlerDecorator(interceptorFactory: (handler: RequestHandler, meta: { propertyKey: string | symbol }) => RequestHandler): DecoratorFunction;
export declare function wrapHandler(handler: RequestHandler, ...decorators: DecoratorFunction[]): RequestHandler;

// Helmet Guards
export declare function CSPGuard(options?: any): DecoratorFunction;
export declare function COEPGuard(options?: any): DecoratorFunction;
export declare function COOPGuard(options?: any): DecoratorFunction;
export declare function CORPGuard(options?: any): DecoratorFunction;
export declare function OriginAgentClusterGuard(): DecoratorFunction;
export declare function ReferrerPolicyGuard(options?: any): DecoratorFunction;
export declare function HSTSGuard(options?: any): DecoratorFunction;
export declare function XContentTypeOptionsGuard(): DecoratorFunction;
export declare function XDNSPrefetchControlGuard(options?: any): DecoratorFunction;
export declare function XDownloadOptionsGuard(): DecoratorFunction;
export declare function XFrameOptionsGuard(options?: any): DecoratorFunction;
export declare function XPermittedCrossDomainPoliciesGuard(options?: any): DecoratorFunction;
export declare function XPoweredByGuard(): DecoratorFunction;
export declare function XXSSProtectionGuard(): DecoratorFunction;
export declare function HelmetGuard(options?: any): DecoratorFunction;

// CORS & Security
export declare function CORSGuard(options?: any): DecoratorFunction;
export declare function XSSGuard(): DecoratorFunction;
export declare function CSRFGuard(): DecoratorFunction;
export declare function AuthJWTGuard(secret: string, options?: any): DecoratorFunction;
export declare function AuthExpressGuard(middleware: Function): DecoratorFunction;
export declare function IdempotentGuard(options?: any): DecoratorFunction;

// Resilience & Performance
export declare function CircuitBreaker(options?: any): DecoratorFunction;
export declare function Timeout(ms?: number): DecoratorFunction;
export declare function Retry(attempts?: number): DecoratorFunction;
export declare function Failover(fallbackFn: Function): DecoratorFunction;
export declare function PerformanceTimer(): DecoratorFunction;
export declare function CQRS(type?: string): DecoratorFunction;
export declare function SmartCache(options?: any): DecoratorFunction;

// Observability
export declare function Logs(options?: any): DecoratorFunction;
export declare function Metrics(): DecoratorFunction;
export declare function TraceSpan(name?: string): DecoratorFunction;

// Catch
export declare function Catch(options?: any): DecoratorFunction;
export declare function CatchHttpErrors(options?: any): DecoratorFunction;
export declare function CatchValidationErrors(): DecoratorFunction;

// Presets
export declare function PresetDecoratorFactory(decorators: DecoratorFunction[]): DecoratorFunction;
export declare function createPreset(name: string, decorators: DecoratorFunction[]): DecoratorFunction;
export declare function combinePresets(...presets: DecoratorFunction[]): DecoratorFunction;
export declare const MyChappieSentinel: DecoratorFunction;
`;
fs.writeFileSync(path.join(distDir, 'index.d.ts'), dtsContent, 'utf8');

console.log('✅ Build de @purecore/one-decorator-4-all concluído com sucesso!');
console.log('📦 Arquivos gerados em dist/:');
fs.readdirSync(distDir).forEach((file) => {
  const stats = fs.statSync(path.join(distDir, file));
  console.log(`   • ${file.padEnd(24)} (${(stats.size / 1024).toFixed(2)} KB)`);
});
