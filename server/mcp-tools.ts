/**
 * Registro unico dos tools do MCP.
 *
 * Antes existiam tres listas separadas: o catalogo JSON que a interface
 * desenha, o `switch` do atalho REST e os `server.tool(...)` do transporte
 * stdio. Um tool novo em uma delas nao aparecia nas outras — e o HTTP
 * respondia "tool desconhecido" para um tool que existia no MCP.
 *
 * Agora ha UMA declaracao por tool (campos + execucao) e tudo e derivado dela:
 *
 *   - `registerTools(server)`       -> transporte stdio (`social-mcp.ts`)
 *   - `registerTools(server)`       -> Streamable HTTP / SSE (`mcp-http.ts`)
 *   - `toolsCatalog()`              -> JSON Schema para a interface
 *   - `runTool(name, args)`         -> atalho REST `/api/mcp/call`
 *
 * Logo, qualquer tool que exista no MCP funciona tambem por HTTP, sem codigo
 * extra: basta adicionar uma entrada em `TOOLS`.
 */
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { SocialApiClient } from './social-api-client.js';
import type { AccountAnalytics, ApiEnvelope, SocialApi, SocialContent, SocialPlatform } from './social-contract.js';
import { DEFAULT_CHANNEL, YouTubePublicClient } from './social-youtube.js';

/* ---------------------------- tipos nominais ----------------------------- */

declare const brand: unique symbol;

/** Marca nominal: dois tipos com a mesma forma e etiquetas diferentes nao se misturam. */
export type Branded<Value, Tag extends string> = Value & { readonly [brand]: Tag };

/** Nome de tool já registrado (nunca uma string qualquer). */
export type ToolName = Branded<string, 'ToolName'>;
/** Identificador de sessao de transporte (Streamable HTTP ou SSE). */
export type SessionId = Branded<string, 'SessionId'>;
/** Porta de rede já validada. */
export type PortNumber = Branded<number, 'PortNumber'>;

export type ToolArguments = Readonly<Record<string, unknown>>;

export type ToolOutcomeKind = 'ok' | 'unknown_tool' | 'invalid_arguments' | 'tool_error';

export interface ToolOutcome {
  readonly kind: ToolOutcomeKind;
  readonly ok: boolean;
  readonly result: unknown;
}

/** Manifesto do tool como a interface o desenha (JSON Schema de entrada). */
export interface ToolInputSchema {
  readonly type: 'object';
  readonly properties: Readonly<Record<string, JsonSchemaField>>;
  readonly required: readonly string[];
}

export interface JsonSchemaField {
  readonly type: 'string' | 'integer';
  readonly description: string;
  readonly enum?: readonly string[];
  readonly minimum?: number;
  readonly maximum?: number;
  readonly default?: number;
  readonly format?: string;
}

export interface ToolCatalogEntry {
  readonly name: string;
  readonly title: string;
  readonly description: string;
  readonly inputSchema: ToolInputSchema;
}

export interface ToolCatalog {
  readonly server: string;
  readonly version: string;
  readonly transports: readonly string[];
  readonly tools: readonly ToolCatalogEntry[];
}

/* ------------------------------ campos ----------------------------------- */

const PLATFORMS = ['youtube', 'instagram', 'tiktok'] as const satisfies readonly SocialPlatform[];

/**
 * Declaracao de um campo de entrada. Dela saem as duas pontas: o validador
 * (zod, usado pelo MCP e pelo REST) e o JSON Schema (usado pela interface).
 */
export type FieldSpec =
  | { readonly kind: 'platform'; readonly description: string }
  | { readonly kind: 'identifier'; readonly description: string }
  | { readonly kind: 'timestamp'; readonly description: string }
  | {
      readonly kind: 'count';
      readonly description: string;
      readonly min: number;
      readonly max: number;
      readonly fallback: number;
    };

type FieldMap = Readonly<Record<string, FieldSpec>>;

function zodField(spec: FieldSpec): z.ZodTypeAny {
  switch (spec.kind) {
    case 'platform':
      return z.enum(PLATFORMS).describe(spec.description);
    case 'identifier':
      return z.string().min(1).max(200).describe(spec.description);
    case 'timestamp':
      return z.string().datetime().describe(spec.description);
    case 'count':
      return z.number().int().min(spec.min).max(spec.max).default(spec.fallback).describe(spec.description);
  }
}

function jsonSchemaField(spec: FieldSpec): JsonSchemaField {
  switch (spec.kind) {
    case 'platform':
      return { type: 'string', enum: PLATFORMS, description: spec.description };
    case 'identifier':
      return { type: 'string', description: spec.description };
    case 'timestamp':
      return { type: 'string', format: 'date-time', description: spec.description };
    case 'count':
      return { type: 'integer', minimum: spec.min, maximum: spec.max, default: spec.fallback, description: spec.description };
  }
}

function shapeOf(fields: FieldMap): z.ZodRawShape {
  const shape: Record<string, z.ZodTypeAny> = {};
  for (const [key, spec] of Object.entries(fields)) shape[key] = zodField(spec);
  return shape;
}

function inputSchemaOf(fields: FieldMap): ToolInputSchema {
  const properties: Record<string, JsonSchemaField> = {};
  for (const [key, spec] of Object.entries(fields)) properties[key] = jsonSchemaField(spec);
  // Campo com `default` e opcional; os outros sao obrigatorios.
  const required = Object.entries(fields)
    .filter(([, spec]) => spec.kind !== 'count')
    .map(([key]) => key);
  return { type: 'object', properties, required };
}

/* ---------------------------- leitura de args ---------------------------- */

/** Erro de entrada do cliente (vira 400, nao 502). */
export class InvalidToolArguments extends Error {
  constructor(detail: string) {
    super(detail);
    this.name = 'InvalidToolArguments';
  }
}

function platformOf(args: ToolArguments, key: string): SocialPlatform {
  const value = args[key];
  const found = PLATFORMS.find((platform) => platform === value);
  if (found === undefined) throw new InvalidToolArguments(`${key} deve ser um de ${PLATFORMS.join(', ')}`);
  return found;
}

function textOf(args: ToolArguments, key: string): string {
  const value = args[key];
  if (typeof value !== 'string' || value.length === 0) throw new InvalidToolArguments(`${key} e obrigatorio`);
  return value;
}

function countOf(args: ToolArguments, key: string, fallback: number): number {
  const value = args[key];
  if (value === undefined) return fallback;
  if (typeof value !== 'number' || Number.isNaN(value)) throw new InvalidToolArguments(`${key} deve ser numero`);
  return value;
}

/* ------------------------------- catalogo -------------------------------- */

const SERVER_NAME = 'maphra-social-network';
const SERVER_VERSION = '1.2.0';

interface SiteSong {
  readonly title?: unknown;
  readonly totalReactions?: unknown;
  readonly views?: unknown;
}

interface SiteData {
  readonly songs?: unknown;
}

function repoRoot(): string {
  return resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
}

/**
 * Caminho do `site.json` gerado. Antes este tool batia por HTTP em
 * `127.0.0.1:4799` (porta que ninguem serve) e voltava sempre
 * "catalogo indisponivel".
 */
function siteDataFile(): string {
  const explicit = process.env['MCP_SITE_DATA'];
  const candidates =
    explicit !== undefined && explicit.length > 0
      ? [resolve(explicit)]
      : [resolve(repoRoot(), 'web', 'dist', 'data', 'site.json'), resolve(repoRoot(), 'dist', 'data', 'site.json')];
  const found = candidates.find((path) => existsSync(path));
  if (found === undefined) {
    throw new Error(`catalogo indisponivel: gere o site (npm run build em web/) ou defina MCP_SITE_DATA. Tentei ${candidates.join(', ')}`);
  }
  return found;
}

async function readSiteData(): Promise<SiteData> {
  const base = process.env['MCP_SITE_BASE'];
  if (base !== undefined && base.length > 0) {
    const response = await fetch(new URL('/data/site.json', base), { signal: AbortSignal.timeout(5_000) });
    if (!response.ok) throw new Error(`catalogo indisponivel: HTTP ${response.status} em ${base}`);
    return (await response.json()) as SiteData;
  }
  return JSON.parse(await readFile(siteDataFile(), 'utf8')) as SiteData;
}

function numeric(value: unknown): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : 0;
}

/**
 * Fonte dos dados sociais.
 *
 * Sem `SOCIAL_API_BASE_URL` o MCP le o canal REAL do YouTube (pagina publica +
 * feed Atom). Com a variavel definida, fala com a API normalizada (o mock em
 * testes, a integracao autorizada em producao). Antes o padrao era o mock, e o
 * MCP devolvia titulos e numeros inventados.
 */
let socialClient: SocialApi | undefined;

function socialApi(): SocialApi {
  if (socialClient !== undefined) return socialClient;
  const base = process.env['SOCIAL_API_BASE_URL']?.trim();
  socialClient =
    base !== undefined && base.length > 0
      ? new SocialApiClient(base)
      : new YouTubePublicClient(process.env['MAPHRA_YOUTUBE'] ?? DEFAULT_CHANNEL);
  return socialClient;
}

async function catalogSummary(): Promise<unknown> {
  const site = await readSiteData();
  const songs: readonly SiteSong[] = Array.isArray(site.songs) ? (site.songs as readonly SiteSong[]) : [];
  return {
    covers: songs.length,
    reactions: songs.reduce((total, song) => total + numeric(song.totalReactions), 0),
    views: songs.reduce((total, song) => total + numeric(song.views), 0),
    top: songs.slice(0, 5).map((song) => (typeof song.title === 'string' ? song.title : '')),
  };
}

/* ------------------------------- os tools -------------------------------- */

export interface ToolDefinition {
  readonly name: ToolName;
  readonly title: string;
  readonly description: string;
  readonly fields: FieldMap;
  readonly run: (args: ToolArguments) => Promise<unknown>;
}

function tool(name: string, title: string, description: string, fields: FieldMap, run: (args: ToolArguments) => Promise<unknown>): ToolDefinition {
  return { name: name as ToolName, title, description, fields, run };
}

export const TOOLS: readonly ToolDefinition[] = [
  tool(
    'list_official_content',
    'Conteúdo oficial',
    'Lista os vídeos publicados no canal oficial da MAPHRA — dados públicos reais do YouTube (título, data, views e likes de cada vídeo).',
    {
      platform: { kind: 'platform', description: 'Plataforma (a leitura pública existe só para YouTube)' },
      limit: { kind: 'count', description: 'Quantidade', min: 1, max: 100, fallback: 25 },
    },
    async (args): Promise<ApiEnvelope<SocialContent[]>> =>
      socialApi().listContent(platformOf(args, 'platform'), countOf(args, 'limit', 25)),
  ),
  tool(
    'get_official_account_analytics',
    'Métricas oficiais',
    'Métricas do canal: inscritos, total de vídeos, views totais e agregado real do período (views e likes dos vídeos publicados nele). Alcance, impressões e comentários exigem autorização do dono — vêm null, nunca estimados.',
    {
      platform: { kind: 'platform', description: 'Plataforma (a leitura pública existe só para YouTube)' },
      accountId: { kind: 'identifier', description: 'Handle (@MaphraMusic) ou id do canal (UC...)' },
      since: { kind: 'timestamp', description: 'Início (ISO)' },
      until: { kind: 'timestamp', description: 'Fim (ISO)' },
    },
    async (args): Promise<ApiEnvelope<AccountAnalytics>> =>
      socialApi().getAccountAnalytics(
        platformOf(args, 'platform'),
        textOf(args, 'accountId'),
        textOf(args, 'since'),
        textOf(args, 'until'),
      ),
  ),
  tool(
    'maphra_catalog_summary',
    'Resumo do catálogo',
    'Covers e reações catalogadas do site, lidos do site.json gerado (ou de MCP_SITE_BASE).',
    {},
    async (): Promise<unknown> => catalogSummary(),
  ),
];

/** Busca nominal: so devolve um `ToolName` que existe no registro. */
export function findTool(name: string): ToolDefinition | undefined {
  return TOOLS.find((entry) => entry.name === name);
}

export function toolNames(): readonly string[] {
  return TOOLS.map((entry) => entry.name);
}

/** Catalogo para a interface: mesma fonte da validacao, sem lista paralela. */
export function toolsCatalog(): ToolCatalog {
  return {
    server: SERVER_NAME,
    version: SERVER_VERSION,
    transports: ['streamable-http:/mcp', 'sse:/sse'],
    tools: TOOLS.map((entry) => ({
      name: entry.name,
      title: entry.title,
      description: entry.description,
      inputSchema: inputSchemaOf(entry.fields),
    })),
  };
}

function failure(kind: Exclude<ToolOutcomeKind, 'ok'>, message: string): ToolOutcome {
  return { kind, ok: false, result: { error: message } };
}

/** Executa qualquer tool registrado — usado pelo REST e pelos transportes MCP. */
export async function runTool(name: string, args: ToolArguments): Promise<ToolOutcome> {
  const entry = findTool(name);
  if (entry === undefined) return failure('unknown_tool', `tool desconhecido: ${name}`);

  const parsed = z.object(shapeOf(entry.fields)).safeParse(args);
  if (!parsed.success) {
    const detail = parsed.error.issues.map((issue) => `${issue.path.join('.') || 'args'}: ${issue.message}`).join('; ');
    return failure('invalid_arguments', detail);
  }

  try {
    return { kind: 'ok', ok: true, result: await entry.run(parsed.data as ToolArguments) };
  } catch (error) {
    if (error instanceof InvalidToolArguments) return failure('invalid_arguments', error.message);
    return failure('tool_error', error instanceof Error ? error.message : 'MCP_ERROR');
  }
}

/**
 * Registra todos os tools no `McpServer` do SDK. O mesmo `registerTools` serve
 * stdio, Streamable HTTP e SSE — por isso os tres transportes nunca divergem.
 */
export function registerTools(server: McpServer): void {
  for (const entry of TOOLS) {
    server.tool(entry.name, entry.description, shapeOf(entry.fields), async (args: unknown) => {
      const outcome = await runTool(entry.name, (args ?? {}) as ToolArguments);
      const content = [{ type: 'text' as const, text: JSON.stringify(outcome.result) }];
      // `isError` só aparece quando há erro: sucesso sem a chave é o contrato
      // que os clientes MCP (e o teste de paridade) esperam.
      return outcome.ok ? { content } : { isError: true, content };
    });
  }
}

export { SERVER_NAME, SERVER_VERSION, PLATFORMS };
