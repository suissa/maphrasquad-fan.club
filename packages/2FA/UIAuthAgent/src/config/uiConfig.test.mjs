import fs from 'node:fs';
import path from 'node:path';
import { test, expect } from 'vitest';
import { fileURLToPath } from 'node:url';

import { loadUiConfig, parseSimpleYaml } from './uiConfig.js';
import { forger, normalizeForgerConfig, PROJECT_NAME, UIAuthAgent } from '../../forger.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const configPath = path.resolve(__dirname, '../../ui.config.yml');

test('ui config yaml declares the Chappie forger project and UI copy', () => {
  const raw = fs.readFileSync(configPath, 'utf8');
  const config = loadUiConfig(raw);

  expect(config.project.name).toBe('Chappie 2FA Passwordless Forger');
  expect(config.auth.login.title).toBe('Entrar sem senha');
  expect(config.auth.login.heroAlt).toBe('Chappie 2FA Passwordless Forger');
  expect(config.app.call.title).toBe('Chappie Call');
  expect(config.classes.auth.container).toBe('auth-container');
  expect(config.classes.auth.heroImage).toBe('auth-hero-image');
  expect(config.classes.auth.devLinkIcon).toBe('dev-link-icon-mini');
  expect(config.assets.hero).toBe('/src/assets/hero.png');
  expect(config.runtime.webrtcStunServerUrl).toBe('stun:stun.l.google.com:19302');
});

test('ui forger exposes UIAuthAgent with locked passwordless factors', () => {
  const config = normalizeForgerConfig({
    security: {
      mtls: false,
      dpop: false,
      magicLink: false,
      passkey: false,
    },
  });
  const agent = forger(config);
  const forged = agent.forge();

  expect(PROJECT_NAME).toBe('Chappie 2FA Passwordless Forger');
  expect(agent.name).toBe('UIAuthAgent');
  expect(typeof agent.forge).toBe('function');
  expect(config.security.mtls).toBe(false);
  expect(config.security.dpop).toBe(false);
  expect(config.security.magicLink).toBe(true);
  expect(config.security.passkey).toBe(true);
  expect(forged.mode).toBe('passwordless-ui');
  expect(forged.uiConfig.project.name).toBe(PROJECT_NAME);
});

test('UIAuthAgent exposes the preferred static forge pattern', async () => {
  const { agent, ui } = await UIAuthAgent.forge({
    security: {
      mtls: false,
      dpop: false,
    },
  });

  expect(agent.name).toBe('UIAuthAgent');
  expect(agent.projectName).toBe(PROJECT_NAME);
  expect(agent.config.security.magicLink).toBe(true);
  expect(agent.config.security.passkey).toBe(true);
  expect(agent.ui).toBe(ui);
  expect(ui.mode).toBe('passwordless-ui');
});

test('simple yaml parser handles nested values used by ui.config.yml', () => {
  const parsed = parseSimpleYaml(`
project:
  name: Example
flags:
  enabled: true
  retries: 3
`);

  expect(parsed).toEqual({
    project: { name: 'Example' },
    flags: { enabled: true, retries: 3 },
  });
});
