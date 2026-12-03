import { spawn } from 'node:child_process';

const scripts = process.argv.slice(2);

if (scripts.length < 2) {
  console.error('Uso: node scripts/start-modules.mjs <script-a> <script-b> [...]');
  process.exit(1);
}

const isWindows = process.platform === 'win32';
const npmCommand = isWindows ? 'npm.cmd' : 'npm';
let shuttingDown = false;

const children = scripts.map((scriptName) => {
  console.log(`[start-modules] iniciando npm run ${scriptName}`);

  const child = spawn(npmCommand, ['run', scriptName], {
    stdio: 'inherit',
    env: process.env,
    // Node 20+ no Windows recusa spawn direto de .cmd sem shell.
    shell: isWindows,
  });

  child.on('exit', (code, signal) => {
    if (shuttingDown) {
      return;
    }

    shuttingDown = true;
    const reason = signal ? `sinal ${signal}` : `codigo ${code}`;
    console.error(`[start-modules] npm run ${scriptName} encerrou com ${reason}`);
    stopChildren(signal || 'SIGTERM');
    process.exitCode = code || 1;
  });

  return child;
});

function stopChildren(signal = 'SIGTERM') {
  for (const child of children) {
    if (!child.killed && child.exitCode === null) {
      child.kill(signal);
    }
  }
}

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    shuttingDown = true;
    stopChildren(signal);
    process.exit(0);
  });
}
