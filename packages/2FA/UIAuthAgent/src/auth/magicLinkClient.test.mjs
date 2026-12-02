import { test, expect } from 'vitest';

import {
  consumeMagicLinkAccess,
  createSecureMagicLinkSession,
  requestMagicLink,
} from './magicLinkClient.js';

test('requestMagicLink posts the phone to the configured magic-link endpoint', async () => {
  const calls = [];
  const response = await requestMagicLink({
    apiUrl: 'https://gateway.test/magic-link',
    phone: '+55 41 99999-9999',
    fetchImpl: async (url, options) => {
      calls.push({ url, options });
      return {
        ok: true,
        json: async () => ({ sent: true, link: 'https://gateway.test/magic-link/confirm?token=abc' }),
      };
    },
  });

  expect(response).toEqual({
    sent: true,
    link: 'https://gateway.test/magic-link/confirm?token=abc',
  });
  expect(calls[0].url).toBe('https://gateway.test/magic-link/request');
  expect(calls[0].options.method).toBe('POST');
  expect(calls[0].options.headers['Content-Type']).toBe('application/json');
  expect(JSON.parse(calls[0].options.body)).toEqual({ phone: '+55 41 99999-9999' });
});

test('requestMagicLink throws the API error message when the request fails', async () => {
  await expect(
    requestMagicLink({
      apiUrl: 'https://gateway.test/magic-link',
      phone: '1',
      fetchImpl: async () => ({
        ok: false,
        json: async () => ({ error: 'Telefone inválido.' }),
      }),
    })
  ).rejects.toThrow(/Telefone inválido\./);
});

test('createSecureMagicLinkSession sends the initial DPoP proof to the secure API', async () => {
  const calls = [];
  const response = await createSecureMagicLinkSession({
    apiUrl: '/secure-magic-link',
    dpopProofFactory: async (url, method) => `proof:${method}:${url}`,
    fetchImpl: async (url, options) => {
      calls.push({ url, options });
      return {
        ok: true,
        json: async () => ({ sessionId: 'sid-1', certificateReady: true }),
      };
    },
  });

  expect(response).toEqual({ sessionId: 'sid-1', certificateReady: true });
  expect(calls[0].url).toBe('/secure-magic-link/session');
  expect(calls[0].options.headers.DPoP).toBe('proof:POST:/secure-magic-link/session');
});

test('requestMagicLink includes the secure session and DPoP headers when configured', async () => {
  const calls = [];
  await requestMagicLink({
    apiUrl: '/secure-magic-link',
    phone: '5515991957645',
    sessionId: 'sid-1',
    dpopProofFactory: async () => 'proof',
    fetchImpl: async (url, options) => {
      calls.push({ url, options });
      return {
        ok: true,
        json: async () => ({ sent: true }),
      };
    },
  });

  expect(calls[0].options.headers.DPoP).toBe('proof');
  expect(calls[0].options.headers['X-MTLS-DPOP-Session']).toBe('sid-1');
});

test('consumeMagicLinkAccess exchanges a one-time URL access code for an app token', async () => {
  const calls = [];
  const response = await consumeMagicLinkAccess({
    apiUrl: '/secure-magic-link',
    access: 'access-1',
    sessionId: 'sid-1',
    dpopProofFactory: async () => 'proof',
    fetchImpl: async (url, options) => {
      calls.push({ url, options });
      return {
        ok: true,
        json: async () => ({ token: 'jwt', username: '5515991957645' }),
      };
    },
  });

  expect(response).toEqual({ token: 'jwt', username: '5515991957645' });
  expect(calls[0].url).toBe('/secure-magic-link/access/consume');
  expect(JSON.parse(calls[0].options.body)).toEqual({ access: 'access-1' });
  expect(calls[0].options.headers['X-MTLS-DPOP-Session']).toBe('sid-1');
});
