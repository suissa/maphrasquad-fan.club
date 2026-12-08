/**
 * Alternativa a passkey: codigo de 6 digitos entregue no WhatsApp.
 *
 * O link mágico prova a posse do telefone, mas depende de WebAuthn funcionar no
 * navegador onde ele foi aberto (webview de WhatsApp/Instagram não abre o
 * prompt). Este caminho mantém a mesma prova de posse sem WebAuthn: o codigo
 * sai pela mesma conversa do WhatsApp, vale 10 minutos e aceita 5 tentativas.
 */
import { createHash, randomInt } from 'node:crypto';

export const CODE_TTL_MS = 10 * 60 * 1000;
export const MAX_CODE_ATTEMPTS = 5;
export const CODE_LENGTH = 6;

/** Gera o codigo com `padStart` para nao perder o zero a esquerda. */
export function generateCode(pick: (min: number, max: number) => number = randomInt): string {
  return String(pick(0, 10 ** CODE_LENGTH)).padStart(CODE_LENGTH, '0');
}

/** Tira espacos, hifens e qualquer coisa que nao seja digito. */
export function cleanCodeInput(raw: string): string {
  return raw.replace(/\D/g, '');
}

export function isValidCodeShape(code: string): boolean {
  return new RegExp(`^\\d{${CODE_LENGTH}}$`).test(code);
}

/**
 * O hash amarra o codigo ao token: o mesmo codigo em outro link nao vale, e o
 * banco nunca guarda o codigo em claro.
 */
export function hashCode(code: string, tokenHash: string): string {
  return createHash('sha256').update(code + ':' + tokenHash).digest('hex');
}

/**
 * Chave do codigo quando nao existe link: o login manda so o codigo, e o
 * registro fica preso ao telefone (nao ao token do link magico).
 */
export function phoneKey(phone: string): string {
  return "tel:" + phone;
}

/** Mensagem enviada no WhatsApp — o codigo tambem vai em grupos de digitos. */
export function codeMessage(code: string): string {
  return (
    'Seu codigo de acesso ao maphrasquad: ' + code +
    ' (vale 10 minutos). Se nao foi voce, ignore esta mensagem.'
  );
}
