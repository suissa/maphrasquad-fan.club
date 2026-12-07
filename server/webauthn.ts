/**
 * 2FA com passkey — leitura do clientDataJSON.
 *
 * O navegador devolve, na resposta da cerimônia, o `clientDataJSON` em base64url:
 * ele carrega o desafio que o servidor emitiu. Ler esse campo é o que permite
 * aceitar a credencial certa quando o mesmo link pediu `options` mais de uma vez
 * (a tela pré-carrega o desafio e o usuário pode clicar antes da resposta).
 *
 * Antes, o servidor verificava contra "o desafio mais recente guardado para o
 * token" e qualquer chamada extra de `options` invalidava a passkey que o
 * usuário estava criando — `Unexpected registration response challenge`.
 */

export interface CredentialLike {
  readonly response?: { readonly clientDataJSON?: unknown } | undefined;
}

/** Desafio (base64url) que o navegador assinou, ou `null` se o corpo não serve. */
export function challengeFromClientData(credential: unknown): string | null {
  if (typeof credential !== 'object' || credential === null) return null;
  const response = (credential as CredentialLike).response;
  if (typeof response !== 'object' || response === null) return null;
  const raw = response.clientDataJSON;
  if (typeof raw !== 'string' || raw.length === 0 || raw.length > 4096) return null;

  let json: string;
  try {
    json = Buffer.from(raw, 'base64url').toString('utf8');
  } catch {
    return null;
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(json);
  } catch {
    return null;
  }
  if (typeof parsed !== 'object' || parsed === null) return null;
  const challenge = (parsed as { challenge?: unknown }).challenge;
  if (typeof challenge !== 'string' || challenge.length === 0 || challenge.length > 256) return null;
  return challenge;
}
