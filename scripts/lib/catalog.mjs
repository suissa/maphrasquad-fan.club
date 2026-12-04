/**
 * maphrasquad — contrato do catalogo canonico de musicas/covers (issue #23)
 *
 * Tres arquivos descrevem o mesmo catalogo e precisam concordar:
 *   data/site.json              -> fonte do site (totais, paginas, reacoes)
 *   data/videos.json            -> proveniencia coletada do YouTube (id, canal, data, views)
 *   data/reactions-by-song.json -> reactions catalogadas por musica
 *
 * Tudo aqui e puro (sem disco e sem rede) para servir de teste e de verificacao no CI.
 */

export const VIDEO_ID = /^[A-Za-z0-9_-]{11}$/;
export const SONG_KEY = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/;
export const OFFICIAL_CHANNEL = 'MAPHRA';

export function canonicalVideoUrl(id) {
  return 'https://www.youtube.com/watch?v=' + id;
}

function isCount(value) {
  return Number.isInteger(value) && value >= 0;
}

function isIsoDate(value) {
  return typeof value === 'string' && ISO_DATE.test(value) && !Number.isNaN(Date.parse(value));
}

function text(value) {
  return typeof value === 'string' ? value.trim() : '';
}

/**
 * Valida o catalogo inteiro. Devolve erros (bloqueiam) e avisos (nao bloqueiam).
 */
export function validateCatalog({ site, videos, reactions } = {}) {
  const errors = [];
  const warnings = [];
  const songs = site && Array.isArray(site.songs) ? site.songs : null;
  if (!songs) return { ok: false, errors: ['data/site.json precisa de um array "songs"'], warnings };
  if (!songs.length) errors.push('catalogo vazio: nenhuma musica em data/site.json');
  if (!videos || typeof videos !== 'object') errors.push('data/videos.json precisa ser um objeto por id');
  if (!reactions || typeof reactions !== 'object') errors.push('data/reactions-by-song.json precisa ser um objeto por key');

  const keys = new Set();
  const ids = new Set();
  const reactionIds = new Set();
  let totalViews = 0;
  let totalReactions = 0;

  songs.forEach((song, index) => {
    const at = 'song[' + index + ']' + (song && song.key ? ' (' + song.key + ')' : '');
    if (!song || typeof song !== 'object') { errors.push(at + ': nao e um objeto'); return; }

    const id = text(song.id);
    if (!VIDEO_ID.test(id)) errors.push(at + ': id de video invalido');
    else if (ids.has(id)) errors.push(at + ': id duplicado');
    ids.add(id);

    const key = text(song.key);
    if (!SONG_KEY.test(key)) errors.push(at + ': key deve ser slug minusculo');
    else if (keys.has(key)) errors.push(at + ': key duplicada');
    keys.add(key);

    if (!text(song.title)) errors.push(at + ': title obrigatorio');
    if (!text(song.artist)) errors.push(at + ': artist obrigatorio');
    if (!text(song.song)) errors.push(at + ': song obrigatorio');
    if (!isIsoDate(song.publish)) errors.push(at + ': publish deve ser data ISO com fuso');
    if (song.url !== undefined && song.url !== canonicalVideoUrl(id)) errors.push(at + ': url deve ser a canonica');
    if (song.channel !== undefined && song.channel !== OFFICIAL_CHANNEL) errors.push(at + ': canal oficial deve ser ' + OFFICIAL_CHANNEL);
    if (!isCount(song.views)) errors.push(at + ': views deve ser inteiro >= 0');
    if (!isCount(song.totalReactions)) errors.push(at + ': totalReactions deve ser inteiro >= 0');

    totalViews += isCount(song.views) ? song.views : 0;
    totalReactions += isCount(song.totalReactions) ? song.totalReactions : 0;

    const source = videos && videos[id];
    if (!source) errors.push(at + ': ausente em data/videos.json');
    else {
      if (source.id !== id) errors.push(at + ': videos.json com id divergente');
      if (isIsoDate(song.publish) && source.publish !== song.publish) errors.push(at + ': publish diverge entre site.json e videos.json');
      if (isCount(song.views) && Number(source.views) !== song.views) errors.push(at + ': views diverge entre site.json e videos.json');
      if (source.channel !== undefined && source.channel !== OFFICIAL_CHANNEL) errors.push(at + ': videos.json fora do canal oficial');
      if (!text(source.channelId)) warnings.push(at + ': videos.json sem channelId (proveniencia incompleta)');
    }

    const group = reactions && reactions[key];
    if (!group) { errors.push(at + ': ausente em data/reactions-by-song.json'); return; }
    if (group.song && group.song.originalId !== id) errors.push(at + ': originalId diverge entre reactions-by-song.json e o catalogo');

    // site.json guarda a lista ja filtrada (prepare-data descarta canal oficial e o proprio cover);
    // e essa lista que alimenta contadores e paginas.
    if (!Array.isArray(song.reactions)) { errors.push(at + ': reactions precisa ser a lista filtrada'); return; }
    if (isCount(song.totalReactions) && song.reactions.length !== song.totalReactions) {
      errors.push(at + ': totalReactions (' + song.totalReactions + ') difere da lista do site (' + song.reactions.length + ')');
    }
    if (!song.reactions.length) warnings.push(at + ': nenhuma reaction catalogada');
    if (group.reactions && Array.isArray(group.reactions) && song.reactions.length > group.reactions.length) {
      errors.push(at + ': lista do site maior que a lista bruta coletada');
    }
    for (const item of song.reactions) {
      const reactionId = text(item && item.id);
      const reactionAt = at + ' / reaction ' + (reactionId || '(sem id)');
      if (!VIDEO_ID.test(reactionId)) { errors.push(reactionAt + ': id de video invalido'); continue; }
      if (reactionId === id) errors.push(reactionAt + ': reaction nao pode ser o proprio cover');
      if (reactionIds.has(reactionId)) errors.push(reactionAt + ': reaction duplicada no catalogo');
      reactionIds.add(reactionId);
      if (!text(item.channel)) errors.push(reactionAt + ': canal obrigatorio');
      if (!text(item.title)) errors.push(reactionAt + ': titulo obrigatorio');
      if (!isCount(Number(item.views))) warnings.push(reactionAt + ': views ausente ou invalido');
      if (!isIsoDate(item.published)) warnings.push(reactionAt + ': published ausente ou invalido');
      if (item.url !== undefined && item.url !== canonicalVideoUrl(reactionId)) errors.push(reactionAt + ': url deve ser a canonica');
    }
  });

  const expectedTotals = { songs: songs.length, views: totalViews, reactions: totalReactions };
  const totals = site.totals || {};
  for (const field of ['songs', 'views', 'reactions']) {
    if (totals[field] !== expectedTotals[field]) {
      errors.push('totals.' + field + ' = ' + totals[field] + ', esperado ' + expectedTotals[field]);
    }
  }

  const videoIds = Object.keys(videos || {});
  for (const id of videoIds) {
    if (!ids.has(id)) errors.push('data/videos.json tem id fora do catalogo: ' + id);
  }

  for (const key of Object.keys(reactions || {})) {
    if (!keys.has(key)) { errors.push('data/reactions-by-song.json tem key fora do catalogo: ' + key); continue; }
    const group = reactions[key];
    if (!group || !Array.isArray(group.reactions)) { errors.push(key + ': grupo sem lista de reactions'); continue; }
    for (const item of group.reactions) {
      const id = text(item && item.id);
      const at = key + ' / reacao bruta ' + (id || '(sem id)');
      if (!VIDEO_ID.test(id)) errors.push(at + ': id de video invalido');
    }
  }

  return { ok: errors.length === 0, errors, warnings, expectedTotals };
}

/** Resumo por musica para relatorios de auditoria. */
export function catalogSummary({ site } = {}) {
  const songs = (site && site.songs) || [];
  return songs.map((song) => ({
    key: song.key,
    id: song.id,
    title: song.title,
    artist: song.artist,
    publish: song.publish,
    views: Number(song.views || 0),
    reactions: Array.isArray(song.reactions) ? song.reactions.length : Number(song.totalReactions || 0)
  }));
}
