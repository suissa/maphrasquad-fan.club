import { api, loadGeneratedJsonOr } from '../lib/api.js';
import type { ChannelSnapshot } from '../types/channel.js';

/**
 * Busca o snapshot atualizado do canal pelo endpoint da API; se a API falhar
 * (ex.: build offline), cai para o JSON gerado junto com o site.
 */
export async function loadChannel(signal?: AbortSignal): Promise<ChannelSnapshot | null> {
  const live = await api.channel(signal);
  if (live.ok) return live.value;
  return loadGeneratedJsonOr<ChannelSnapshot | null>('/data/channel.json', null, signal);
}
