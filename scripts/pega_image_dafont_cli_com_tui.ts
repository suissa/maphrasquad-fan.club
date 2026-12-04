#!/usr/bin/env bun
/**
 * pega-image-dafont.ts
 *
 * Uso:
 *   pega-image-dafont <url_ou_arquivo.txt>
 *
 * Exemplos:
 *   pega-image-dafont "https://www.dafont.com/handvetica-neue.font?fpp=200&text=fan.club"
 *   pega-image-dafont dafont-list.txt
 *
 * Funcionalidades:
 * - Busca HTML da página do DaFont e extrai o URL em `div.preview` (`background-image:url(...)`).
 * - Baixa a imagem PNG de preview.
 * - Inverte as cores RGB mantendo o canal alpha (transparência) intacto.
 * - Salva `<nome_da_fonte>.png` em `/mnt/d/www/Freelas/_____suissadev/Maphra/images/fonts`.
 * - Processa até 10 itens em paralelo com TUI em tempo real no terminal.
 * - Exibe duração total e quantidade de imagens geradas ao final.
 */

import { mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { PNG } from "pngjs";

const OUTPUT_DIR = "/mnt/d/www/Freelas/_____suissadev/Maphra/images/fonts";
const CONCURRENCY = 10;
const REQUEST_TIMEOUT_MS = 20000;

type ItemStatus = "pending" | "processing" | "done" | "error";

interface FontJob {
  index: number;
  url: string;
  fontName: string;
  status: ItemStatus;
  detail?: string;
}

const ANSI = {
  reset: "\x1b[0m",
  bold: "\x1b[1m",
  dim: "\x1b[2m",
  cyan: "\x1b[36m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  red: "\x1b[31m",
  white: "\x1b[37m",
  clearScreen: "\x1b[2J\x1b[H",
  hideCursor: "\x1b[?25l",
  showCursor: "\x1b[?25h",
};

const SPINNER_FRAMES = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];

/**
 * Extrai um nome base legível da fonte a partir da URL da página ou do parâmetro `ttf=` da imagem.
 */
function deriveFontNameFromUrl(pageUrl: string): string {
  try {
    const parsed = new URL(pageUrl);
    const pathname = parsed.pathname.split("/").filter(Boolean).pop() || "font";
    const cleaned = pathname.replace(/\.font$/i, "").replace(/[^a-zA-Z0-9_-]/g, "_");
    return cleaned || "font";
  } catch {
    const match = pageUrl.match(/\/([^/?#]+)\.font/i);
    return match?.[1] ? match[1].replace(/[^a-zA-Z0-9_-]/g, "_") : "font";
  }
}

/**
 * Lê a entrada do CLI: pode ser uma única URL ou um caminho para arquivo .txt com várias URLs.
 */
async function loadInputUrls(target: string): Promise<string[]> {
  const trimmed = target.trim();
  if (!trimmed) {
    throw new Error("Argumento vazio. Informe uma URL do DaFont ou um arquivo .txt.");
  }

  // Verifica se é um arquivo existente
  const resolvedPath = path.resolve(process.cwd(), trimmed);
  if (existsSync(resolvedPath)) {
    const rawContent = await Bun.file(resolvedPath).text();
    const urls = rawContent
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line.length > 0 && !line.startsWith("#"));

    if (urls.length === 0) {
      throw new Error(`O arquivo "${trimmed}" não contém URLs válidas.`);
    }
    return urls;
  }

  // Caso contrário, trata como URL única
  try {
    const parsed = new URL(trimmed);
    if (!["http:", "https:"].includes(parsed.protocol)) {
      throw new Error("Protocolo inválido. Use http ou https.");
    }
    return [trimmed];
  } catch {
    throw new Error(
      `Entrada inválida: "${trimmed}". Forneça uma URL válida ou um arquivo existente (ex: dafont-list.txt).`
    );
  }
}

/**
 * Faz requisição HTTP com headers realistas de navegador e timeout.
 */
async function fetchWithTimeout(url: string, timeoutMs = REQUEST_TIMEOUT_MS): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        "User-Agent":
          "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36",
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/png,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9,pt-BR;q=0.8,pt;q=0.7",
        Referer: "https://www.dafont.com/",
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status} ao acessar ${url}`);
    }

    return response;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Decodifica entidades HTML básicas como &amp; em URLs extraídas do atributo style.
 */
function decodeHtmlEntities(str: string): string {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

/**
 * Extrai a URL da imagem de preview dentro do elemento `div.preview` no HTML da página.
 */
function extractPreviewImageUrl(html: string, pageUrl: string): { imageUrl: string; ttfName?: string } {
  // Procura por <div ... class="...preview..." ... style="...background-image:url(...)">
  // ou variações da ordem dos atributos class e style
  const divPreviewRegex =
    /<div\b[^>]*\bclass\s*=\s*["'][^"']*\bpreview\b[^"']*["'][^>]*\bstyle\s*=\s*["']([^"']*)["'][^>]*>|<div\b[^>]*\bstyle\s*=\s*["']([^"']*)["'][^>]*\bclass\s*=\s*["'][^"']*\bpreview\b[^"']*["'][^>]*>/i;

  const divMatch = html.match(divPreviewRegex);
  if (!divMatch) {
    throw new Error("Elemento div.preview não encontrado no HTML.");
  }

  const styleAttr = decodeHtmlEntities(divMatch[1] || divMatch[2] || "");
  const bgUrlMatch = styleAttr.match(/background-image\s*:\s*url\(\s*['"]?([^'"()]+)['"]?\s*\)/i);

  if (!bgUrlMatch || !bgUrlMatch[1]) {
    throw new Error("URL de background-image não encontrada dentro de div.preview.");
  }

  let rawImgUrl = bgUrlMatch[1].trim();
  if (rawImgUrl.startsWith("//")) {
    rawImgUrl = `https:${rawImgUrl}`;
  }

  const resolvedImgUrl = new URL(rawImgUrl, pageUrl);
  const ttfParam = resolvedImgUrl.searchParams.get("ttf") || undefined;

  return {
    imageUrl: resolvedImgUrl.toString(),
    ttfName: ttfParam,
  };
}

/**
 * Inverte as cores RGB de um buffer PNG mantendo o canal alpha intacto.
 */
function invertPngColors(pngBuffer: Buffer): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const png = new PNG();
    png.parse(pngBuffer, (err, parsed) => {
      if (err) {
        reject(new Error(`Falha ao decodificar PNG: ${err.message}`));
        return;
      }

      // Percorre pixels em passos de 4 bytes: R, G, B, A
      for (let i = 0; i < parsed.data.length; i += 4) {
        parsed.data[i] = 255 - parsed.data[i];         // R
        parsed.data[i + 1] = 255 - parsed.data[i + 1]; // G
        parsed.data[i + 2] = 255 - parsed.data[i + 2]; // B
        // parsed.data[i + 3] (Alpha) permanece preservado
      }

      const chunks: Buffer[] = [];
      const outStream = parsed.pack();

      outStream.on("data", (chunk: Buffer) => chunks.push(chunk));
      outStream.on("end", () => resolve(Buffer.concat(chunks)));
      outStream.on("error", (packErr: Error) =>
        reject(new Error(`Falha ao codificar PNG invertido: ${packErr.message}`))
      );
    });
  });
}

/**
 * Formata milissegundos em formato legível (ex: 4.32s ou 1m 12.5s).
 */
function formatDuration(ms: number): string {
  const seconds = ms / 1000;
  if (seconds < 60) {
    return `${seconds.toFixed(2)}s`;
  }
  const mins = Math.floor(seconds / 60);
  const remSec = (seconds % 60).toFixed(1);
  return `${mins}m ${remSec}s`;
}

/**
 * Renderiza a TUI completa no terminal.
 */
function renderTui(jobs: FontJob[], spinnerIdx: number, startedAt: number, finished = false): void {
  const spinner = SPINNER_FRAMES[spinnerIdx % SPINNER_FRAMES.length];
  const elapsed = formatDuration(Date.now() - startedAt);

  const total = jobs.length;
  const doneCount = jobs.filter((j) => j.status === "done").length;
  const processingCount = jobs.filter((j) => j.status === "processing").length;
  const errorCount = jobs.filter((j) => j.status === "error").length;

  const lines: string[] = [];
  lines.push(`${ANSI.bold}${ANSI.cyan}╔══════════════════════════════════════════════════════════════╗${ANSI.reset}`);
  lines.push(`${ANSI.bold}${ANSI.cyan}║              PEGA-IMAGE-DAFONT  •  TUI RUNNER                ║${ANSI.reset}`);
  lines.push(`${ANSI.bold}${ANSI.cyan}╚══════════════════════════════════════════════════════════════╝${ANSI.reset}`);
  lines.push(
    `${ANSI.dim}Destino:${ANSI.reset} ${ANSI.white}${OUTPUT_DIR}${ANSI.reset}`
  );
  lines.push(
    `${ANSI.bold}Progresso:${ANSI.reset} ${ANSI.green}${doneCount}/${total} concluídos${ANSI.reset} ` +
      `• ${ANSI.yellow}${processingCount} ativos (máx ${CONCURRENCY})${ANSI.reset} ` +
      `• ${ANSI.red}${errorCount} erros${ANSI.reset} ` +
      `• ${ANSI.cyan}Tempo: ${elapsed}${ANSI.reset}`
  );
  lines.push(`${ANSI.dim}────────────────────────────────────────────────────────────────${ANSI.reset}`);

  for (const job of jobs) {
    let badge = "";
    let nameColor = ANSI.white;

    switch (job.status) {
      case "pending":
        badge = `${ANSI.dim}[ ] Aguardando${ANSI.reset}`;
        nameColor = ANSI.dim;
        break;
      case "processing":
        badge = `${ANSI.yellow}[${spinner}] Processando${ANSI.reset}`;
        nameColor = ANSI.bold + ANSI.yellow;
        break;
      case "done":
        badge = `${ANSI.green}[✓] Finalizado${ANSI.reset}`;
        nameColor = ANSI.green;
        break;
      case "error":
        badge = `${ANSI.red}[✗] Erro${ANSI.reset}`;
        nameColor = ANSI.red;
        break;
    }

    const detailText = job.detail ? ` ${ANSI.dim}(${job.detail})${ANSI.reset}` : "";
    lines.push(`${badge}  ${nameColor}${job.fontName}.png${ANSI.reset}${detailText}`);
  }

  lines.push(`${ANSI.dim}────────────────────────────────────────────────────────────────${ANSI.reset}`);
  if (!finished) {
    lines.push(`${ANSI.dim}Executando com até ${CONCURRENCY} processos em paralelo...${ANSI.reset}`);
  } else {
    lines.push(`${ANSI.bold}${ANSI.green}Processamento concluído!${ANSI.reset}`);
  }

  process.stdout.write(ANSI.clearScreen + lines.join("\n") + "\n");
}

/**
 * Executa o fluxo completo para um único job de fonte.
 */
async function processSingleJob(job: FontJob): Promise<void> {
  job.status = "processing";
  job.detail = "buscando página";

  try {
    // 1. Baixa o HTML da página do DaFont
    const pageRes = await fetchWithTimeout(job.url);
    const html = await pageRes.text();

    // 2. Extrai o link da imagem de preview do elemento div.preview
    job.detail = "extraindo div.preview";
    const { imageUrl, ttfName } = extractPreviewImageUrl(html, job.url);

    // Atualiza nome caso venha de forma mais específica (mantém o nome limpo da fonte)
    const fallbackName = job.fontName;
    const finalBaseName = (fallbackName || ttfName || "font").replace(/\.png$/i, "");
    job.fontName = finalBaseName;

    // 3. Baixa a imagem PNG
    job.detail = "baixando PNG";
    const imgRes = await fetchWithTimeout(imageUrl);
    const arrayBuffer = await imgRes.arrayBuffer();
    const rawPngBuffer = Buffer.from(arrayBuffer);

    // 4. Inverte as cores
    job.detail = "invertendo cores";
    const invertedPngBuffer = await invertPngColors(rawPngBuffer);

    // 5. Salva como <nome_da_fonte>.png no diretório de destino
    job.detail = "salvando arquivo";
    const outputFilePath = path.join(OUTPUT_DIR, `${finalBaseName}.png`);
    await Bun.write(outputFilePath, invertedPngBuffer);

    job.status = "done";
    job.detail = "salvo";
  } catch (err) {
    job.status = "error";
    job.detail = err instanceof Error ? err.message : String(err);
  }
}

/**
 * Pool de concorrência limitado a `concurrency` workers em paralelo.
 */
async function runWithConcurrency(jobs: FontJob[], concurrency: number): Promise<void> {
  let cursor = 0;

  async function worker(): Promise<void> {
    while (true) {
      const currentIndex = cursor++;
      if (currentIndex >= jobs.length) {
        return;
      }
      await processSingleJob(jobs[currentIndex]);
    }
  }

  const workerCount = Math.min(concurrency, jobs.length);
  const workers = Array.from({ length: workerCount }, () => worker());
  await Promise.all(workers);
}

async function main(): Promise<void> {
  const arg = process.argv[2];
  if (!arg) {
    console.error("Uso: pega-image-dafont <url_ou_arquivo.txt>");
    console.error('Exemplo: pega-image-dafont "https://www.dafont.com/handvetica-neue.font?fpp=200&text=fan.club"');
    console.error("Exemplo: pega-image-dafont dafont-list.txt");
    process.exit(1);
  }

  const urls = await loadInputUrls(arg);
  await mkdir(OUTPUT_DIR, { recursive: true });

  const jobs: FontJob[] = urls.map((url, idx) => ({
    index: idx,
    url,
    fontName: deriveFontNameFromUrl(url),
    status: "pending",
  }));

  const startedAt = Date.now();
  let spinnerIdx = 0;

  process.stdout.write(ANSI.hideCursor);
  renderTui(jobs, spinnerIdx, startedAt, false);

  const uiTimer = setInterval(() => {
    spinnerIdx++;
    renderTui(jobs, spinnerIdx, startedAt, false);
  }, 100);

  try {
    await runWithConcurrency(jobs, CONCURRENCY);
  } finally {
    clearInterval(uiTimer);
    renderTui(jobs, spinnerIdx, startedAt, true);
    process.stdout.write(ANSI.showCursor);
  }

  const totalDurationMs = Date.now() - startedAt;
  const generatedCount = jobs.filter((j) => j.status === "done").length;
  const failedCount = jobs.filter((j) => j.status === "error").length;

  console.log("");
  console.log(`${ANSI.bold}Resumo Final:${ANSI.reset}`);
  console.log(`• Total de imagens geradas: ${ANSI.bold}${ANSI.green}${generatedCount}${ANSI.reset}`);
  if (failedCount > 0) {
    console.log(`• Falhas: ${ANSI.bold}${ANSI.red}${failedCount}${ANSI.reset}`);
  }
  console.log(`• Tempo de duração: ${ANSI.bold}${ANSI.cyan}${formatDuration(totalDurationMs)}${ANSI.reset}`);
  console.log(`• Pasta de saída: ${OUTPUT_DIR}`);
}

main().catch((err) => {
  process.stdout.write(ANSI.showCursor);
  console.error(`\nErro fatal: ${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
});