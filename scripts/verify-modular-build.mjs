import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const DIST = join(ROOT, '..', 'dist');
const SNAPSHOT_ROOT = mkdtempSync(join(tmpdir(), 'maphra-modular-build-'));
const LEGACY_DIST = join(SNAPSHOT_ROOT, 'legacy-dist');

function filesIn(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = join(directory, entry.name);
    return entry.isDirectory()
      ? filesIn(fullPath)
      : [relative(directory, fullPath)];
  });
}

function snapshotFiles(directory, root = directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = join(directory, entry.name);
    return entry.isDirectory()
      ? snapshotFiles(fullPath, root)
      : [relative(root, fullPath)];
  });
}

try {
  execFileSync(process.execPath, ['scripts/build-site.mjs'], { cwd: join(ROOT, '..'), stdio: 'inherit' });
  cpSync(DIST, LEGACY_DIST, { recursive: true });

  execFileSync(process.execPath, ['scripts/generate-site.mjs'], { cwd: join(ROOT, '..'), stdio: 'inherit' });

  const legacyFiles = snapshotFiles(LEGACY_DIST).sort();
  const modularFiles = snapshotFiles(DIST).sort();
  const missing = legacyFiles.filter((file) => !modularFiles.includes(file));
  const unexpected = modularFiles.filter((file) => !legacyFiles.includes(file));
  const different = legacyFiles.filter((file) => modularFiles.includes(file)
    && !readFileSync(join(LEGACY_DIST, file)).equals(readFileSync(join(DIST, file))));

  if (missing.length || unexpected.length || different.length) {
    console.error('Modular build does not match the legacy build.');
    if (missing.length) console.error('Missing:', missing);
    if (unexpected.length) console.error('Unexpected:', unexpected);
    if (different.length) console.error('Different:', different);
    process.exitCode = 1;
  } else {
    console.log('Modular build matches the legacy build: ' + legacyFiles.length + ' files verified.');
  }
} finally {
  rmSync(SNAPSHOT_ROOT, { recursive: true, force: true });
}
