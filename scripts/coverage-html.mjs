/**
 * Gera um relatorio de cobertura em HTML (tema escuro) a partir de um lcov.info.
 *
 *   node scripts/coverage-html.mjs [lcov] [saida]
 *
 * Sem dependencias: le o lcov, calcula linhas/funcoes/ramos por arquivo e escreve
 * `index.html` (resumo) + uma pagina por arquivo com o fonte marcado.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const lcovPath = process.argv[2] ?? join(ROOT, 'coverage', 'lcov.info');
const outDir = process.argv[3] ?? join(ROOT, 'coverage', 'html');

const pct = (hit, total) => (total === 0 ? 100 : (hit / total) * 100);
const fmt = (n) => (Math.round(n * 10) / 10).toFixed(1);
const tone = (p) => (p >= 90 ? 'good' : p >= 75 ? 'ok' : p >= 50 ? 'warn' : 'bad');

/** Converte um lcov.info em registros por arquivo. */
function parseLcov(text) {
  const files = [];
  let current = null;
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (line.startsWith('SF:')) {
      current = { path: line.slice(3), lines: new Map(), fnFound: 0, fnHit: 0, brFound: 0, brHit: 0, fns: [] };
      files.push(current);
      continue;
    }
    if (!current) continue;
    if (line.startsWith('DA:')) {
      const [ln, hits] = line.slice(3).split(',');
      current.lines.set(Number(ln), Number(hits));
    } else if (line.startsWith('FNDA:')) {
      const [hits] = line.slice(5).split(',');
      current.fnFound += 1;
      if (Number(hits) > 0) current.fnHit += 1;
    } else if (line.startsWith('BRDA:')) {
      const parts = line.slice(5).split(',');
      current.brFound += 1;
      if (Number(parts[3]) > 0) current.brHit += 1;
    } else if (line === 'end_of_record') {
      current = null;
    }
  }
  return files.map((f) => {
    const total = f.lines.size;
    const hit = [...f.lines.values()].filter((v) => v > 0).length;
    return {
      path: f.path,
      rel: relative(ROOT, f.path).split(sep).join('/'),
      lines: f.lines,
      linePct: pct(hit, total),
      lineHit: hit,
      lineTotal: total,
      fnPct: pct(f.fnHit, f.fnFound),
      fnHit: f.fnHit,
      fnTotal: f.fnFound,
      brPct: pct(f.brHit, f.brFound),
      brHit: f.brHit,
      brTotal: f.brFound
    };
  });
}

const css = `
:root{--bg:#0b0d12;--panel:#12161f;--panel2:#171c27;--line:#242b39;--text:#e6ebf5;--dim:#94a1b8;
--good:#3ddc97;--ok:#4cc2ff;--warn:#ffc861;--bad:#ff6b81;--accent:#7c5cff}
*{box-sizing:border-box}
body{margin:0;background:radial-gradient(1200px 600px at 15% -10%,#1a1230 0%,var(--bg) 55%);
color:var(--text);font:14px/1.55 ui-sans-serif,system-ui,"Segoe UI",Roboto,sans-serif}
a{color:inherit;text-decoration:none}
header{padding:28px 32px 12px;border-bottom:1px solid var(--line);display:flex;gap:18px;align-items:baseline;flex-wrap:wrap}
h1{margin:0;font-size:20px;letter-spacing:-.01em}
.sub{color:var(--dim);font-size:13px}
main{padding:24px 32px 64px;max-width:1240px}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:14px;margin-bottom:24px}
.card{background:linear-gradient(180deg,var(--panel2),var(--panel));border:1px solid var(--line);border-radius:14px;padding:16px 18px}
.card .k{color:var(--dim);font-size:12px;text-transform:uppercase;letter-spacing:.08em}
.card .v{font-size:28px;font-weight:650;margin-top:6px}
table{width:100%;border-collapse:separate;border-spacing:0;background:var(--panel);border:1px solid var(--line);border-radius:14px;overflow:hidden}
th,td{padding:10px 14px;text-align:left;border-bottom:1px solid var(--line);font-size:13px;white-space:nowrap}
th{background:var(--panel2);color:var(--dim);font-weight:600;font-size:12px;text-transform:uppercase;letter-spacing:.06em}
tr:last-child td{border-bottom:0}
tbody tr:hover{background:#161b26}
td.num{font-variant-numeric:tabular-nums;text-align:right}
.bar{display:inline-block;vertical-align:middle;height:7px;border-radius:6px;background:#1f2634;min-width:120px;overflow:hidden}
.bar>i{display:block;height:100%;border-radius:6px}
.good{color:var(--good)}.ok{color:var(--ok)}.warn{color:var(--warn)}.bad{color:var(--bad)}
.bg-good{background:var(--good)}.bg-ok{background:var(--ok)}.bg-warn{background:var(--warn)}.bg-bad{background:var(--bad)}
code{font:12.5px/1.4 ui-monospace,SFMono-Regular,Menlo,monospace}
pre{margin:0;background:#0d1017;border:1px solid var(--line);border-radius:14px;padding:10px 0;overflow:auto;font:12.5px/1.55 ui-monospace,SFMono-Regular,Menlo,monospace}
.ln{display:block;padding:0 14px 0 0;white-space:pre}
.ln .n{display:inline-block;width:64px;padding-right:14px;text-align:right;color:#4a5468;user-select:none}
.ln.miss{background:rgba(255,107,129,.10)}
.ln.miss .n{color:#ff8f9f}
.ln.hit .c{color:#cdd6e6}
.ln.miss .c{color:#ffc3cc}
.legend{color:var(--dim);font-size:12.5px;margin:10px 0 0;display:flex;gap:16px;flex-wrap:wrap}
.chip{display:inline-block;padding:2px 8px;border-radius:999px;font-size:11.5px;border:1px solid var(--line);color:var(--dim)}
`;

function page(title, body, sub = '') {
  return `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><style>${css}</style></head>
<body><header><h1>${title}</h1><span class="sub">${sub}</span></header><main>${body}</main></body></html>`;
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function lineBar(p, width = 120) {
  return `<span class="bar" style="width:${width}px"><i class="bg-${tone(p)}" style="width:${Math.max(2, Math.min(100, p))}%"></i></span>`;
}

const files = parseLcov(readFileSync(lcovPath, 'utf8')).sort((a, b) => a.rel.localeCompare(b.rel));
if (files.length === 0) {
  console.error(`lcov vazio: ${lcovPath}`);
  process.exit(1);
}

const totals = files.reduce(
  (acc, f) => ({
    hit: acc.hit + f.lineHit,
    total: acc.total + f.lineTotal,
    fnHit: acc.fnHit + f.fnHit,
    fnTotal: acc.fnTotal + f.fnTotal,
    brHit: acc.brHit + f.brHit,
    brTotal: acc.brTotal + f.brTotal
  }),
  { hit: 0, total: 0, fnHit: 0, fnTotal: 0, brHit: 0, brTotal: 0 }
);

mkdirSync(outDir, { recursive: true });

const filePage = (f) => `file-${f.rel.replace(/[^a-zA-Z0-9]+/g, '_')}.html`;

for (const f of files) {
  let source = '';
  try {
    source = readFileSync(f.path, 'utf8');
  } catch {
    source = '';
  }
  const srcLines = source.split(/\r?\n/);
  const rows = srcLines
    .map((text, index) => {
      const n = index + 1;
      const hits = f.lines.get(n);
      if (hits === undefined) return `<span class="ln"><span class="n">${n}</span><span class="c">${esc(text)}</span></span>`;
      const cls = hits > 0 ? 'hit' : 'miss';
      return `<span class="ln ${cls}" title="${hits} execuções"><span class="n">${n}</span><span class="c">${esc(text)}</span></span>`;
    })
    .join('');

  const body = `
<p><a href="index.html" class="chip">← resumo</a></p>
<div class="cards">
  <div class="card"><div class="k">Linhas</div><div class="v ${tone(f.linePct)}">${fmt(f.linePct)}%</div>
    <div>${f.lineHit}/${f.lineTotal} ${lineBar(f.linePct, 150)}</div></div>
  <div class="card"><div class="k">Funções</div><div class="v ${tone(f.fnPct)}">${fmt(f.fnPct)}%</div><div>${f.fnHit}/${f.fnTotal}</div></div>
  <div class="card"><div class="k">Ramos</div><div class="v ${tone(f.brPct)}">${fmt(f.brPct)}%</div><div>${f.brHit}/${f.brTotal}</div></div>
</div>
<pre>${rows}</pre>
<p class="legend"><span class="chip">vermelho = linha não executada</span><span class="chip">cinza à esquerda = número da linha</span></p>`;

  writeFileSync(join(outDir, filePage(f)), page(f.rel, body, `cobertura de ${f.rel}`));
}

const rows = files
  .map(
    (f) => `<tr>
  <td><a href="${filePage(f)}"><code>${esc(f.rel)}</code></a></td>
  <td class="num ${tone(f.linePct)}">${fmt(f.linePct)}%</td>
  <td>${lineBar(f.linePct)}</td>
  <td class="num">${f.lineHit}/${f.lineTotal}</td>
  <td class="num ${tone(f.fnPct)}">${fmt(f.fnPct)}%</td>
  <td class="num ${tone(f.brPct)}">${fmt(f.brPct)}%</td>
</tr>`
  )
  .join('');

const linePct = pct(totals.hit, totals.total);
const fnPct = pct(totals.fnHit, totals.fnTotal);
const brPct = pct(totals.brHit, totals.brTotal);

const body = `
<div class="cards">
  <div class="card"><div class="k">Linhas</div><div class="v ${tone(linePct)}">${fmt(linePct)}%</div><div>${totals.hit}/${totals.total}</div></div>
  <div class="card"><div class="k">Funções</div><div class="v ${tone(fnPct)}">${fmt(fnPct)}%</div><div>${totals.fnHit}/${totals.fnTotal}</div></div>
  <div class="card"><div class="k">Ramos</div><div class="v ${tone(brPct)}">${fmt(brPct)}%</div><div>${totals.brHit}/${totals.brTotal}</div></div>
  <div class="card"><div class="k">Arquivos</div><div class="v">${files.length}</div><div>${files.filter((f) => f.linePct === 100).length} com 100% das linhas</div></div>
</div>
<table><thead><tr><th>Arquivo</th><th class="num">Linhas</th><th></th><th class="num">Exec.</th><th class="num">Funções</th><th class="num">Ramos</th></tr></thead>
<tbody>${rows}</tbody></table>
<p class="legend"><span>Gerado de <code>${esc(relative(ROOT, lcovPath))}</code> em ${new Date().toISOString().slice(0, 16).replace('T', ' ')} UTC.</span></p>`;

writeFileSync(join(outDir, 'index.html'), page('Cobertura da API', body, `${files.length} arquivos · ${fmt(linePct)}% das linhas`));
console.log(`HTML: ${join(outDir, 'index.html')} (${files.length} arquivos, ${fmt(linePct)}% linhas)`);
