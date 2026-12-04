import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { applyPhotoMetadata, isLicenseKind, validateGallery } from '../scripts/lib/gallery.mjs';

const load = (name) => JSON.parse(readFileSync(new URL('../data/' + name, import.meta.url), 'utf8'));

function base() {
  return {
    albums: [
      { id: 'album-a', photos: [{ id: 'album-a/1.webp', albumId: 'album-a' }, { id: 'album-a/2.jpg', albumId: 'album-a' }] },
      { id: 'album-b', photos: [{ id: 'album-b/1.webp', albumId: 'album-b' }] }
    ],
    tags: { 'album-a': ['BehindTheScenes', 'Live'], 'album-a/1.webp': ['CloseUp'] },
    metadata: {
      albums: { 'album-a': { author: 'Maphra Squad', license: 'permission' } },
      photos: {
        'album-a/1.webp': { author: 'Foto: Ana', license: 'own-work', description: 'Palco' },
        'album-a/2.jpg': { author: 'Foto: Bruno', license: 'cc-by' },
        'album-b/1.webp': { author: 'Foto: Caio', license: 'cc-by-sa', hidden: true }
      }
    }
  };
}

test('galeria versionada atual passa (avisos de direitos sao esperados)', () => {
  const data = base();
  const result = validateGallery(data);
  assert.deepEqual(result.errors, []);
  assert.equal(result.ok, true);
});

test('tag precisa ser hashtag valida, sem repeticao e dentro do limite', () => {
  const data = base();
  data.tags['album-a'] = ['ok_tag', 'ok_tag', 'com espaco', 'a', 'x'.repeat(30), ...Array.from({ length: 10 }, (_, i) => 'tag' + i)];
  const result = validateGallery(data);
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((error) => error.includes('tag repetida')));
  assert.ok(result.errors.some((error) => error.includes('tag invalida "com espaco"')));
  assert.ok(result.errors.some((error) => error.includes('no maximo 12 tags')));
});

test('tag e metadado de alvo inexistente sao erro', () => {
  const data = base();
  data.tags['album-fantasma'] = ['Live'];
  data.metadata.photos['album-a/nao-existe.jpg'] = { author: 'X', license: 'cc0' };
  const result = validateGallery(data);
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((error) => error.includes('tag de alvo inexistente')));
  assert.ok(result.errors.some((error) => error.includes('metadado de foto inexistente')));
});

test('foto publicada exige autoria e licenca; ausencia vira aviso', () => {
  const data = base();
  delete data.metadata.photos['album-a/2.jpg'];
  const withMetaGone = validateGallery(data);
  assert.ok(withMetaGone.warnings.some((warning) => warning.includes('foto sem metadado')));
  data.metadata.photos['album-a/2.jpg'] = { author: '', license: 'cc-by' };
  assert.equal(validateGallery(data).ok, false);
  data.metadata.photos['album-a/2.jpg'] = { author: 'Bruno' };
  assert.ok(validateGallery(data).errors.some((error) => error.includes('licenca obrigatoria')));
});

test('licenca fora da lista e erro e unknown gera aviso de direitos', () => {
  const data = base();
  data.metadata.albums['album-a'].license = 'all-rights-reserved-by-me';
  assert.equal(validateGallery(data).ok, false);
  data.metadata.albums['album-a'].license = 'unknown';
  const result = validateGallery(data);
  assert.equal(result.ok, true);
  assert.ok(result.warnings.some((warning) => warning.includes('direitos nao comprovados')));
  assert.equal(isLicenseKind('cc-by'), true);
  assert.equal(isLicenseKind('gratis'), false);
});

test('hidden precisa ser booleano e foto oculta e listada', () => {
  const data = base();
  data.metadata.photos['album-a/1.webp'].hidden = 'sim';
  assert.equal(validateGallery(data).ok, false);
  data.metadata.photos['album-a/1.webp'].hidden = true;
  const result = validateGallery(data);
  assert.ok(result.hidden.includes('photos[album-a/1.webp]'));
});

test('applyPhotoMetadata junta tags de album e foto, sem duplicar', () => {
  const data = base();
  const photo = applyPhotoMetadata({ id: 'album-a/1.webp', albumId: 'album-a', src: 'x.webp' }, { tags: data.tags, metadata: data.metadata });
  assert.deepEqual(photo.tags, ['CloseUp', 'BehindTheScenes', 'Live']);
  assert.equal(photo.author, 'Foto: Ana');
  assert.equal(photo.license, 'own-work');
  assert.equal(photo.description, 'Palco');
});

test('applyPhotoMetadata herda metadado do album e remove foto oculta', () => {
  const data = base();
  const inherited = applyPhotoMetadata({ id: 'album-a/2.jpg', albumId: 'album-a' }, { tags: data.tags, metadata: { albums: data.metadata.albums, photos: {} } });
  assert.equal(inherited.author, 'Maphra Squad');
  assert.equal(inherited.license, 'permission');
  const hiddenPhoto = applyPhotoMetadata({ id: 'album-b/1.webp', albumId: 'album-b' }, { tags: data.tags, metadata: data.metadata });
  assert.equal(hiddenPhoto, null);
  const hiddenAlbum = applyPhotoMetadata(
    { id: 'album-a/1.webp', albumId: 'album-a' },
    { tags: {}, metadata: { albums: { 'album-a': { author: 'X', license: 'cc0', hidden: true } }, photos: {} } }
  );
  assert.equal(hiddenAlbum, null);
});

test('metadados versionados usam apenas licencas conhecidas', () => {
  const meta = load('gallery.json');
  for (const entry of Object.values(meta.albums || {})) {
    if (entry.license !== undefined) assert.equal(isLicenseKind(entry.license), true, String(entry.license));
  }
  const tags = load('gallery-tags.json');
  const result = validateGallery({
    albums: Object.keys(tags).map((id) => ({ id, photos: [{ id: id + '/placeholder.webp', albumId: id }] })),
    tags,
    metadata: {}
  });
  assert.deepEqual(result.errors.filter((error) => !error.includes('foto sem metadado')), []);
});
