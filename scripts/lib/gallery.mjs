/**
 * maphrasquad — contrato da galeria (issue #28)
 *
 * A galeria nasce do sistema de arquivos (images/gallery/<album>/<foto>), e dois
 * arquivos opcionais completam o acervo:
 *   data/gallery-tags.json  -> tags por album ou por foto
 *   data/gallery.json       -> metadados: autoria, licenca/direitos, descricao, ocultacao
 *
 * Regras (puras, sem disco/rede, para teste e CI):
 *   - tag: 2-24 caracteres, [A-Za-z0-9_], sem repeticao (ignorando caixa), no maximo 12 por alvo;
 *   - chave de tag precisa ser um album ou uma foto existente;
 *   - metadado so em album/foto existente;
 *   - foto publicada exige autoria e licenca conhecida; sem metadado vira aviso;
 *   - licenca fora da lista e erro; "unknown" nunca vale como direito comprovado;
 *   - foto oculta continua no acervo (soft hide) e sai do site.
 */

export const LICENSE_KINDS = ['own-work', 'permission', 'cc0', 'cc-by', 'cc-by-sa', 'cc-by-nd', 'unknown'];
export const MAX_TAGS = 12;
export const MAX_DESCRIPTION = 280;
const TAG_PATTERN = /^[A-Za-z0-9_]{2,24}$/;

export function isLicenseKind(value) {
  return typeof value === 'string' && LICENSE_KINDS.includes(value);
}

export function cleanTag(value) {
  return String(value == null ? '' : value).trim();
}

export function validateTagList(tags, at) {
  if (!Array.isArray(tags)) return [at + ': tags deve ser uma lista'];
  const errors = [];
  if (tags.length > MAX_TAGS) errors.push(at + ': no maximo ' + MAX_TAGS + ' tags');
  const seen = new Set();
  for (const raw of tags) {
    const tag = cleanTag(raw);
    if (!TAG_PATTERN.test(tag)) {
      errors.push(at + ': tag invalida "' + tag + '"');
      continue;
    }
    const key = tag.toLowerCase();
    if (seen.has(key)) errors.push(at + ': tag repetida "' + tag + '"');
    seen.add(key);
  }
  return errors;
}

export function validateGallery(input) {
  const errors = [];
  const warnings = [];
  const hidden = [];
  const albums = input && Array.isArray(input.albums) ? input.albums : [];
  if (!albums.length) errors.push('galeria vazia: nenhum album em images/gallery');

  const albumIds = new Set(albums.map((album) => album.id));
  const photoIds = new Set(albums.flatMap((album) => album.photos.map((photo) => photo.id)));
  for (const album of albums) {
    if (!album.id) errors.push('album sem id');
    if (!album.photos.length) warnings.push('album vazio: ' + album.id);
    for (const photo of album.photos) {
      if (!String(photo.id).startsWith(album.id + '/')) errors.push('foto fora do album: ' + photo.id);
    }
  }

  const tags = (input && input.tags) || {};
  for (const [key, value] of Object.entries(tags)) {
    if (!albumIds.has(key) && !photoIds.has(key)) {
      errors.push('tag de alvo inexistente: ' + key);
      continue;
    }
    errors.push(...validateTagList(value, 'tags[' + key + ']'));
  }

  const metadata = (input && input.metadata) || {};
  const photos = metadata.photos || {};
  const metaAlbums = metadata.albums || {};

  function validateEntry(entry, at, isAlbum) {
    if (!entry || typeof entry !== 'object') {
      errors.push(at + ': metadado invalido');
      return;
    }
    const author = String(entry.author == null ? '' : entry.author).trim();
    if (!isAlbum && !author) errors.push(at + ': autoria obrigatoria');
    if (entry.license !== undefined && !isLicenseKind(entry.license)) errors.push(at + ': licenca invalida');
    if (entry.license === 'unknown') warnings.push(at + ': direitos nao comprovados (license=unknown)');
    if (!isAlbum && entry.license === undefined) errors.push(at + ': licenca obrigatoria');
    if (entry.description !== undefined && String(entry.description).length > MAX_DESCRIPTION) {
      errors.push(at + ': descricao acima de ' + MAX_DESCRIPTION + ' caracteres');
    }
    if (entry.hidden !== undefined && typeof entry.hidden !== 'boolean') errors.push(at + ': hidden deve ser booleano');
    if (entry.hidden === true) hidden.push(at);
  }

  for (const [albumId, entry] of Object.entries(metaAlbums)) {
    if (!albumIds.has(albumId)) {
      errors.push('metadado de album inexistente: ' + albumId);
      continue;
    }
    validateEntry(entry, 'albums[' + albumId + ']', true);
  }
  for (const [photoId, entry] of Object.entries(photos)) {
    if (!photoIds.has(photoId)) {
      errors.push('metadado de foto inexistente: ' + photoId);
      continue;
    }
    validateEntry(entry, 'photos[' + photoId + ']', false);
  }

  for (const id of photoIds) {
    if (!photos[id] && !hidden.includes('photos[' + id + ']')) warnings.push('foto sem metadado (autoria/direitos): ' + id);
  }

  return { ok: errors.length === 0, errors, warnings, hidden };
}

/** Aplica metadados e tags numa foto; devolve null quando a foto esta oculta. */
export function applyPhotoMetadata(photo, options) {
  const opt = options || {};
  const entry = (opt.metadata && opt.metadata.photos && opt.metadata.photos[photo.id]) || {};
  const albumEntry = (opt.metadata && opt.metadata.albums && opt.metadata.albums[photo.albumId]) || {};
  if (entry.hidden === true || albumEntry.hidden === true) return null;
  const rawTags = opt.tags || {};
  const tags = [
    ...(Array.isArray(rawTags[photo.id]) ? rawTags[photo.id] : []),
    ...(Array.isArray(rawTags[photo.albumId]) ? rawTags[photo.albumId] : [])
  ].map(cleanTag).filter((tag) => TAG_PATTERN.test(tag));
  const seen = new Set();
  const unique = [];
  for (const tag of tags) {
    const key = tag.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(tag);
  }
  const license = isLicenseKind(entry.license) ? entry.license : isLicenseKind(albumEntry.license) ? albumEntry.license : null;
  return {
    ...photo,
    tags: unique,
    author: String(entry.author || albumEntry.author || '').trim() || null,
    license,
    description: String(entry.description || albumEntry.description || '').trim() || null,
    source: String(entry.source || albumEntry.source || '').trim() || null
  };
}
