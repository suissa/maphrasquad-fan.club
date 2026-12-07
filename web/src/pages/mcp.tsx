/**
 * Painel MCP na interface.
 *
 * Consome o servidor MCP HTTP (web/scripts/mcp-http.mjs):
 *  - `GET /api/mcp/tools` desenha o formulario de cada tool;
 *  - `POST /api/mcp/call` executa e mostra o resultado.
 *
 * Nada aqui sabe o nome dos campos: a UI e gerada a partir do `inputSchema`,
 * entao um tool novo no servidor aparece sozinho na tela.
 */
import { useEffect, useMemo, useState, type ReactElement } from 'react';
import { CountUpNumber } from '../components/CountUpNumber.js';
import { useLang } from '../lib/i18n.js';

export interface McpToolProperty {
  readonly type?: string;
  readonly enum?: readonly string[];
  readonly description?: string;
  readonly default?: unknown;
  readonly minimum?: number;
  readonly maximum?: number;
  readonly format?: string;
}

export interface McpTool {
  readonly name: string;
  readonly title?: string;
  readonly description: string;
  readonly inputSchema: {
    readonly properties?: Record<string, McpToolProperty>;
    readonly required?: readonly string[];
  };
}

interface ToolsResponse {
  readonly server: string;
  readonly version: string;
  readonly transports: readonly string[];
  readonly tools: readonly McpTool[];
}

interface CallResult {
  readonly ok: boolean;
  readonly result: unknown;
}

/**
 * Base do servidor MCP.
 *
 * Vazio = mesma origem: o Vite (dev) e o `scripts/serve.mjs` (producao)
 * encaminham `/api/mcp/*`, `/mcp`, `/sse` e `/messages` para o MCP, entao a
 * pagina funciona em qualquer porta e por qualquer host — antes o painel
 * chamava `127.0.0.1:8350` fixo e, servido de outra maquina, falava com a
 * maquina do visitante. `VITE_MCP_BASE` continua valendo para apontar direto.
 */
const MCP_BASE = ((import.meta.env['VITE_MCP_BASE'] as string | undefined) ?? '').replace(/\/$/, '');

function fieldDefault(property: McpToolProperty): string {
  if (property.default !== undefined) return String(property.default);
  if (property.enum !== undefined && property.enum.length > 0) return property.enum[0] ?? '';
  if (property.format === 'date-time') return new Date().toISOString().slice(0, 19) + 'Z';
  return '';
}

export function McpPanel(): ReactElement {
  const atual = useLang();
  const [tools, setTools] = useState<readonly McpTool[]>([]);
  const [active, setActive] = useState<string | null>(null);
  const [values, setValues] = useState<Record<string, string>>({});
  const [result, setResult] = useState<CallResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let alive = true;
    void fetch(`${MCP_BASE}/api/mcp/tools`)
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error(`HTTP ${response.status}`))))
      .then((data: ToolsResponse) => {
        if (!alive) return;
        setTools(data.tools);
        const first = data.tools[0];
        if (first !== undefined) {
          setActive(first.name);
          setValues(defaultsFor(first));
        }
      })
      .catch((cause: unknown) => {
        if (alive) setError(cause instanceof Error ? cause.message : 'MCP indisponível');
      });
    return () => {
      alive = false;
    };
  }, []);

  const current = useMemo(() => tools.find((tool) => tool.name === active) ?? null, [tools, active]);

  function selectTool(tool: McpTool): void {
    setActive(tool.name);
    setValues(defaultsFor(tool));
    setResult(null);
  }

  async function run(): Promise<void> {
    if (current === null) return;
    setRunning(true);
    setResult(null);
    setError(null);
    try {
      const args: Record<string, string | number> = {};
      for (const [key, value] of Object.entries(values)) {
        if (value.length === 0) continue;
        const isInteger = current.inputSchema.properties?.[key]?.type === 'integer';
        args[key] = isInteger ? Number(value) : value;
      }
      const response = await fetch(`${MCP_BASE}/api/mcp/call`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: current.name, arguments: args }),
      });
      setResult((await response.json()) as CallResult);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'falha ao chamar o MCP');
    } finally {
      setRunning(false);
    }
  }

  if (error !== null) {
    return (
      <article>
        <h1>MCP (HTTP)</h1>
        <p className="empty">
          {atual === 'en' ? 'MCP server unavailable at' : 'Servidor MCP indisponível em'}{' '}
          <code>{MCP_BASE.length > 0 ? MCP_BASE : window.location.origin}</code>.{' '}
          {atual === 'en' ? 'Start it with' : 'Suba com'} <code>npm run mcp</code> {atual === 'en' ? 'in' : 'em'} <code>web/</code>.
        </p>
      </article>
    );
  }

  return (
    <article>
      <h1>MCP (HTTP)</h1>
      <p className="lead">
        O servidor MCP social roda por HTTP ({' '}
        <code>{MCP_BASE}/mcp</code>, SSE em <code>{MCP_BASE}/sse</code>) e expõe <CountUpNumber value={tools.length} /> tools — os mesmos do
        transporte stdio. A interface chama <code>{MCP_BASE}/api/mcp/call</code>.
      </p>

      <div className="mcp">
        <nav className="mcp__tools" aria-label="Tools">
          {tools.map((tool) => (
            <button
              key={tool.name}
              type="button"
              aria-pressed={tool.name === active}
              onClick={() => selectTool(tool)}
            >
              {tool.title ?? tool.name}
            </button>
          ))}
        </nav>

        {current !== null ? (
          <section className="card">
            <h2>{current.title ?? current.name}</h2>
            <p>{current.description}</p>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                void run();
              }}
            >
              {Object.entries(current.inputSchema.properties ?? {}).map(([key, property]) => {
                const required = current.inputSchema.required?.includes(key) ?? false;
                const label = `${key}${required ? ' *' : ''} — ${property.description ?? property.type ?? ''}`;
                return (
                  <label key={key} className="mcp__field">
                    <span>{label}</span>
                    {property.enum !== undefined ? (
                      <select
                        value={values[key] ?? ''}
                        onChange={(event) => setValues({ ...values, [key]: event.target.value })}
                      >
                        {property.enum.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        type={property.type === 'integer' ? 'number' : 'text'}
                        value={values[key] ?? ''}
                        min={property.minimum}
                        max={property.maximum}
                        onChange={(event) => setValues({ ...values, [key]: event.target.value })}
                      />
                    )}
                  </label>
                );
              })}
              <button type="submit" className="mcp__run" disabled={running}>
                {running ? 'Executando…' : 'Executar tool'}
              </button>
            </form>
          </section>
        ) : null}

        {result !== null ? (
          <section className="card">
            <h2>Resultado</h2>
            <p className="meta">{result.ok ? 'ok' : 'erro'}</p>
            <pre className="mcp__result">{JSON.stringify(result.result, null, 2)}</pre>
          </section>
        ) : null}
      </div>
    </article>
  );
}

function defaultsFor(tool: McpTool): Record<string, string> {
  const values: Record<string, string> = {};
  for (const [key, property] of Object.entries(tool.inputSchema.properties ?? {})) {
    values[key] = fieldDefault(property);
  }
  return values;
}
