/**
 * Gera o arquivo de verificacao do Google Search Console.
 *
 * Uso: `GOOGLE_SITE_VERIFICATION=<token> npm run build`
 * O arquivo sai em `web/dist/google<token>.html`, que e o caminho que o
 * Search Console pede para baixar/colocar na raiz do site.
 */
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = join(resolve(SCRIPT_DIR, '..'), 'dist');

const token = process.env['GOOGLE_SITE_VERIFICATION'];
if (token && token.trim().length > 0) {
  const clean = token.trim();
  mkdirSync(OUT_DIR, { recursive: true });
  const file = join(OUT_DIR, `google${clean}.html`);
  if (!existsSync(file)) {
    writeFileSync(file, `google-site-verification: google${clean}.html\n`);
    console.log(`[seo] verificação do Google gerada: google${clean}.html`);
  }
} else {
  console.log('[seo] GOOGLE_SITE_VERIFICATION não definida — pulei o arquivo de verificação');
}
