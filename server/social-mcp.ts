import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import { SocialApiClient } from './social-api-client.js';

const server = new McpServer({ name: 'maphra-social-network', version: '1.0.0' });
const api = new SocialApiClient();
const platform = z.enum(['youtube', 'instagram', 'tiktok']);

server.tool('list_official_content', 'Lista conteúdos publicados nos canais oficiais da MAPHRA. Retorna o contrato normalizado da Social Network API.', {
  platform, limit: z.number().int().min(1).max(100).default(25)
}, async ({ platform: selected, limit }) => {
  try {
    const result = await api.listContent(selected, limit);
    return { content: [{ type: 'text', text: JSON.stringify(result) }] };
  } catch (error) {
    return { isError: true, content: [{ type: 'text', text: JSON.stringify({ error: error instanceof Error ? error.message : 'SOCIAL_API_ERROR' }) }] };
  }
});

server.tool('get_official_account_analytics', 'Obtém métricas oficiais de audiência e engajamento de uma conta autorizada.', {
  platform, accountId: z.string().min(1).max(200),
  since: z.string().datetime(), until: z.string().datetime()
}, async ({ platform: selected, accountId, since, until }) => {
  try {
    const result = await api.getAccountAnalytics(selected, accountId, since, until);
    return { content: [{ type: 'text', text: JSON.stringify(result) }] };
  } catch (error) {
    return { isError: true, content: [{ type: 'text', text: JSON.stringify({ error: error instanceof Error ? error.message : 'SOCIAL_API_ERROR' }) }] };
  }
});

const transport = new StdioServerTransport();
await server.connect(transport);
