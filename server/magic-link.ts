/**
 * Link mágico do 2FA — decisões de ambiente.
 *
 * O "modo dev" existe para rodar o login sem WhatsApp (máquina local sem
 * evolution-go): a API devolve o próprio link em `devLink` e a tela mostra
 * "Abrir link de teste agora".
 *
 * Fora do desenvolvimento isso não pode acontecer: devolver o link para quem
 * pediu equivale a entregar o acesso daquele telefone a qualquer pessoa. Antes,
 * qualquer falha no envio do WhatsApp também devolvia o link — e como a
 * produção está sem `EVOLUTION_GO_URL`, o envio sempre falhava e o site ficava
 * em modo dev por acidente.
 *
 * Regra: `devLink` só com `MAGIC_LINK_DEV=1` **e** `NODE_ENV !== 'production'`.
 */

export interface MagicLinkEnv {
  readonly MAGIC_LINK_DEV?: string | undefined;
  readonly NODE_ENV?: string | undefined;
}

/** `true` só quando o ambiente é explicitamente de desenvolvimento. */
export function devLinkAllowed(env: MagicLinkEnv = process.env): boolean {
  return env.MAGIC_LINK_DEV === '1' && env.NODE_ENV !== 'production';
}

/**
 * URL que vai na mensagem do WhatsApp.
 *
 * Aponta para o app (`/account/`), não para a página legada `/conta.html`: o app
 * lê `#link=` e já abre a tela de confirmação da passkey com o token carregado.
 */
export function magicLinkFor(origin: string, token: string): string {
  const base = origin.replace(/\/+$/, '');
  return `${base}/account/#link=${token}`;
}

/** Link a devolver no corpo da resposta: só em desenvolvimento, nunca em produção. */
export function devLinkFor(link: string, env: MagicLinkEnv = process.env): string | undefined {
  return devLinkAllowed(env) ? link : undefined;
}
