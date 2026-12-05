/**
 * Compara o gerador modular (scripts/generate-site.mjs) com o gerador legado
 * (scripts/build-site.mjs) sem tocar no dist/ publicado: cada um escreve em um
 * diretorio temporario proprio (MAPHRA_OUT) e os dois resultados sao comparados.
 *
 * Uso: npm run verify:modular-build
 * Sai com codigo 1 e lista o que diverge (arquivo faltando, sobrando ou diferente,
 * com a primeira linha diferente).
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SNAPSHOT_ROOT = mkdtempSync(join(tmpdir(), 'maphra-modular-build-'));
const LEGACY_DIST = join(SNAPSHOT_ROOT, 'legacy-dist');
const MODULAR_DIST = join(SNAPSHOT_ROOT, 'modular-dist');

function snapshotFiles(directory, root = directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = join(directory, entry.name);
    return entry.isDirectory()
      ? snapshotFiles(fullPath, root)
      : [relative(root, fullPath)];
  });
}

function firstDifferentLine(a, b) {
  const la = readFileSync(a, 'utf8').split('\n');
  const lb = readFileSync(b, 'utf8').split('\n');
  const max = Math.max(la.length, lb.length);
  for (let i = 0; i < max; i += 1) {
    if (la[i] !== lb[i]) {
      return 'linha ' + (i + 1) + ':\n    legado:  ' + String(la[i]).slice(0, 160) + '\n    modular: ' + String(lb[i]).slice(0, 160);
    }
  }
  return '(sem diferenca textual — conteudo binario)';
}

function run(script) {
  execFileSync(process.execPath, [script], {
    cwd: ROOT,
    stdio: 'inherit',
    env: { ...process.env, MAPHRA_OUT: script.includes('generate-site') ? MODULAR_DIST : LEGACY_DIST }
  });
}

try {
  run('scripts/build-site.mjs');
  run('scripts/generate-site.mjs');

  const legacyFiles = snapshotFiles(LEGACY_DIST).sort();
  const modularFiles = snapshotFiles(MODULAR_DIST).sort();
  const missing = legacyFiles.filter((file) => !modularFiles.includes(file));
  const unexpected = modularFiles.filter((file) => !legacyFiles.includes(file));
  const different = legacyFiles.filter((file) => modularFiles.includes(file)
    && !readFileSync(join(LEGACY_DIST, file)).equals(readFileSync(join(MODULAR_DIST, file))));

  // arquivo que so o legado gera = pagina ainda nao portada para scripts/pages/.
  // Isso e aviso, nao falha: o gerador modular cresce por partes.
  if (missing.length) {
    console.warn('Ainda nao portado para o gerador modular (' + missing.length + '):');
    console.warn('  ' + missing.join(', '));
  }

  if (unexpected.length || different.length) {
    console.error('Modular build diverges from the legacy build.');
    if (unexpected.length) console.error('Unexpected:', unexpected);
    if (different.length) {
      console.error('Different:', different);
      for (const file of different.slice(0, 5)) {
        console.error('  ' + file + ' — ' + firstDifferentLine(join(LEGACY_DIST, file), join(MODULAR_DIST, file)));
      }
    }
    process.exitCode = 1;
  } else {
    const shared = legacyFiles.filter((file) => modularFiles.includes(file)).length;
    console.log('Modular build matches the legacy build in the ' + shared + ' files it already generates.');
  }
} finally {
  rmSync(SNAPSHOT_ROOT, { recursive: true, force: true });
}
