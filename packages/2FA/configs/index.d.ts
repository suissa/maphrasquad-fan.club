/**
 * @purecore/one-config-4-all v1.0.0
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
