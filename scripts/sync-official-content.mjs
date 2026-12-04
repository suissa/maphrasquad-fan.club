import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const DATA = join(ROOT, 'data');
const OUTPUT = join(DATA, 'official-content.json');
mkdirSync(DATA, { recursive: true });

const previous = existsSync(OUTPUT) ? JSON.parse(readFileSync(OUTPUT, 'utf8')) : { items: [] };
const previousItems = Array.isArray(previous.items) ? previous.items : [];
const sources = {};
const collected = [];
const timeout = Number(process.env.OFFICIAL_CONTENT_TIMEOUT_MS || 15000);

async function request(url, options = {}) {
  const response = await fetch(url, { ...options, signal: AbortSignal.timeout(timeout) });
  if (!response.ok) throw new Error('HTTP ' + response.status);
  return response;
}
function decodeXml(value) {
  return String(value || '').replace(/&amp;/g, '&').replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
}
function tag(xml, name) {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = xml.match(new RegExp('<' + escaped + '(?:\\s[^>]*)?>([\\s\\S]*?)<\\/' + escaped + '>'));
  return match ? decodeXml(match[1].replace(/<[^>]+>/g, '').trim()) : '';
}
function attr(xml, name) {
  const match = xml.match(new RegExp('\\b' + name + '="([^"]*)"'));
  return match ? decodeXml(match[1]) : '';
}
function normalizeItem(item) {
  const url = String(item.url || '').trim();
  if (!/^https:\/\//i.test(url)) return null;
  return {
    id: String(item.id || url).slice(0, 180),
    platform: String(item.platform || 'unknown'),
    title: String(item.title || 'Official update').slice(0, 300),
    description: String(item.description || '').slice(0, 1200),
    url,
    thumbnail: /^https:\/\//i.test(String(item.thumbnail || '')) ? item.thumbnail : null,
    publishedAt: item.publishedAt || null,
    collectedAt: new Date().toISOString()
  };
}

const channelId = process.env.MAPHRA_YOUTUBE_CHANNEL_ID || (() => {
  try { return JSON.parse(readFileSync(join(DATA, 'site.json'), 'utf8')).channel.channelId; } catch { return ''; }
})();
if (channelId) {
  try {
    const xml = await (await request('https://www.youtube.com/feeds/videos.xml?channel_id=' + encodeURIComponent(channelId))).text();
    const entries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map((match) => {
      const entry = match[1];
      const videoId = tag(entry, 'yt:videoId');
      const link = entry.match(/<link[^>]+rel="alternate"[^>]+href="([^"]+)"/);
      const thumbnail = entry.match(/<media:thumbnail[^>]+url="([^"]+)"/);
      return normalizeItem({
        id: 'youtube:' + videoId, platform: 'youtube', title: tag(entry, 'title'),
        description: tag(entry, 'media:description'),
        url: link ? decodeXml(link[1]) : 'https://www.youtube.com/watch?v=' + videoId,
        thumbnail: thumbnail ? decodeXml(thumbnail[1]) : null,
        publishedAt: tag(entry, 'published')
      });
    }).filter(Boolean);
    collected.push(...entries);
    sources.youtube = { status: 'ok', count: entries.length, channelId, checkedAt: new Date().toISOString() };
  } catch (error) {
    sources.youtube = { status: 'error', message: String(error.message || error), checkedAt: new Date().toISOString() };
  }
} else {
  sources.youtube = { status: 'not_configured', count: 0, checkedAt: new Date().toISOString() };
}

const igUser = process.env.MAPHRA_INSTAGRAM_USER_ID;
const igToken = process.env.MAPHRA_INSTAGRAM_ACCESS_TOKEN;
if (igUser && igToken) {
  try {
    const url = new URL('https://graph.facebook.com/v22.0/' + encodeURIComponent(igUser) + '/media');
    url.searchParams.set('fields', 'id,caption,media_type,permalink,media_url,thumbnail_url,timestamp');
    url.searchParams.set('limit', '25');
    url.searchParams.set('access_token', igToken);
    const payload = await (await request(url)).json();
    const entries = (payload.data || []).map((x) => normalizeItem({
      id: 'instagram:' + x.id, platform: 'instagram', title: (x.caption || '').split('\n')[0] || 'Instagram post',
      description: x.caption || '', url: x.permalink, thumbnail: x.thumbnail_url || x.media_url, publishedAt: x.timestamp
    })).filter(Boolean);
    collected.push(...entries);
    sources.instagram = { status: 'ok', count: entries.length, checkedAt: new Date().toISOString() };
  } catch (error) {
    sources.instagram = { status: 'error', message: String(error.message || error), checkedAt: new Date().toISOString() };
  }
} else {
  sources.instagram = { status: 'not_configured', count: 0, note: 'Requires an authorized Instagram Graph API account and token.', checkedAt: new Date().toISOString() };
}

const ttToken = process.env.MAPHRA_TIKTOK_ACCESS_TOKEN;
if (ttToken) {
  try {
    const response = await request('https://open.tiktokapis.com/v2/video/list/?fields=id,title,video_description,create_time,cover_image_url,share_url', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + ttToken, 'Content-Type': 'application/json' },
      body: JSON.stringify({ max_count: 20 })
    });
    const payload = await response.json();
    const entries = (payload.data?.videos || []).map((x) => normalizeItem({
      id: 'tiktok:' + x.id, platform: 'tiktok', title: x.title || x.video_description || 'TikTok video',
      description: x.video_description || '', url: x.share_url,
      thumbnail: x.cover_image_url, publishedAt: x.create_time ? new Date(x.create_time * 1000).toISOString() : null
    })).filter(Boolean);
    collected.push(...entries);
    sources.tiktok = { status: 'ok', count: entries.length, checkedAt: new Date().toISOString() };
  } catch (error) {
    sources.tiktok = { status: 'error', message: String(error.message || error), checkedAt: new Date().toISOString() };
  }
} else {
  sources.tiktok = { status: 'not_configured', count: 0, note: 'Requires an authorized TikTok Display API token.', checkedAt: new Date().toISOString() };
}

const merged = new Map();
for (const item of [...collected, ...previousItems]) {
  const normalized = normalizeItem(item);
  if (normalized && !merged.has(normalized.id)) merged.set(normalized.id, normalized);
}
const items = [...merged.values()].sort((a, b) => String(b.publishedAt || b.collectedAt).localeCompare(String(a.publishedAt || a.collectedAt))).slice(0, 300);
const result = { schemaVersion: 1, generatedAt: new Date().toISOString(), sources, items };
writeFileSync(OUTPUT, JSON.stringify(result, null, 2) + '\n');
console.log('Official content:', items.length, 'items; sources:', JSON.stringify(sources));
