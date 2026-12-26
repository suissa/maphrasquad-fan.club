import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import Database from 'better-sqlite3';
import sharp from 'sharp';
import {
  asOriginalTempPath,
  asRawImageBuffer,
  ImageOptimizationError,
  optimizeGalleryImage,
} from '../server/dist/image-optimizer.js';
import { createHeartStore } from '../server/dist/hearts.js';
import {
  asLikedGalleryUserId,
  createLikedGalleryResolver,
} from '../server/dist/liked-gallery.js';
import {
  asNotificationActorId,
  asNotificationBody,
  asNotificationHref,
  asNotificationRecipientId,
  asNotificationTitle,
  createNotificationStore,
} from '../server/dist/notifications.js';

test('optimizeGalleryImage redimensiona ate 800px, escolhe menor entre WebP/JPG e apaga o original', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'maphra-opt-'));
  try {
    const raw = await sharp({
      create: { width: 1600, height: 1000, channels: 4, background: { r: 160, g: 30, b: 60, alpha: 1 } },
    })
      .png()
      .toBuffer();

    const origPath = join(dir, 'original-upload.png');
    writeFileSync(origPath, raw);
    assert.equal(existsSync(origPath), true);

    const result = await optimizeGalleryImage(asRawImageBuffer(raw), 'minha-foto.png', {
      originalTempPath: asOriginalTempPath(origPath),
    });

    assert.equal(result.width, 800);
    assert.equal(result.height, 500);
    assert.ok(result.format === 'webp' || result.format === 'jpeg');
    assert.equal(result.mime, result.format === 'webp' ? 'image/webp' : 'image/jpeg');
    assert.ok(result.filename.endsWith(result.format === 'webp' ? '.webp' : '.jpg'));
    assert.ok(result.size < raw.length, `expected ${result.size} < ${raw.length}`);
    assert.equal(result.originalDeleted, true);
    assert.equal(existsSync(origPath), false, 'arquivo original deve ser apagado apos conversao');

    // Confere que o formato escolhido eh de fato <= ao outro formato
    const webpBuf = await sharp(raw).resize({ width: 800, withoutEnlargement: true }).webp({ quality: 82, effort: 4 }).toBuffer();
    const jpgBuf = await sharp(raw).resize({ width: 800, withoutEnlargement: true }).flatten({ background: { r: 10, g: 10, b: 12 } }).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
    assert.equal(result.size, Math.min(webpBuf.length, jpgBuf.length));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('optimizeGalleryImage nao amplia imagens menores que 800px e apaga original mesmo em erro', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'maphra-opt-small-'));
  try {
    const small = await sharp({
      create: { width: 420, height: 280, channels: 3, background: { r: 40, g: 40, b: 50 } },
    })
      .jpeg()
      .toBuffer();

    const smallRes = await optimizeGalleryImage(asRawImageBuffer(small), 'pequena.jpeg');
    assert.equal(smallRes.width, 420);
    assert.equal(smallRes.height, 280);

    const badPath = join(dir, 'corrompida.png');
    const badBuf = Buffer.from('not-a-real-image');
    writeFileSync(badPath, badBuf);
    await assert.rejects(
      () => optimizeGalleryImage(asRawImageBuffer(badBuf), 'corrompida.png', { originalTempPath: asOriginalTempPath(badPath) }),
      ImageOptimizationError,
    );
    assert.equal(existsSync(badPath), false, 'arquivo original deve ser apagado mesmo em falha');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('likedGallery resolver junta fotos do acervo e profile_arts na ordem mais recente', () => {
  const db = new Database(':memory:');
  const hearts = createHeartStore(db);
  hearts.toggle('u:alice', 'gallery', 'Animes/sample-photo.png', true);
  hearts.toggle('u:alice', 'gallery', 'art-123', true);

  const resolver = createLikedGalleryResolver({
    repoRoot: '/nonexistent-test-dir',
    listHeartEntries: (uid) => hearts.mineAllDetailed(`u:${uid}`, 'gallery'),
    findArtMeta: (id) => (id === 'art-123' ? { id: 'art-123', user_id: 'bob', filename: 'retrato.webp' } : undefined),
    findNickByUserId: (uid) => (uid === 'bob' ? 'bobfan' : null),
  });

  const detailed = hearts.mineAllDetailed('u:alice', 'gallery');
  assert.equal(detailed.length, 2);
  assert.equal(detailed[0].targetId, 'art-123');

  const resolved = resolver.resolveForUser(asLikedGalleryUserId('alice'));
  assert.equal(resolved.length, 1);
  assert.equal(resolved[0].kind, 'art');
  assert.equal(resolved[0].src, '/api/profiles/bobfan/arts/art-123/img');
  assert.equal(resolved[0].album, 'bobfan');
  db.close();
});

test('notifications store entrega eventos em tempo real e atualiza contagem de nao lidas', () => {
  const db = new Database(':memory:');
  const store = createNotificationStore(db);
  const alice = asNotificationRecipientId('user-alice');
  const bob = asNotificationActorId('user-bob');
  const received = [];

  const unsubscribe = store.subscribe(alice, (event) => received.push(event));
  assert.equal(received.length, 1);
  assert.deepEqual(received[0], { type: 'ready', unreadCount: 0 });
  assert.equal(store.subscriberCount(alice), 1);

  const created = store.notify({
    recipientId: alice,
    actorId: bob,
    kind: 'gallery_like',
    title: asNotificationTitle('@bob curtiu sua imagem'),
    body: asNotificationBody('retrato.webp'),
    href: asNotificationHref('/profile/alice/'),
  });

  assert.equal(received.length, 2);
  assert.equal(received[1].type, 'notification');
  assert.equal(received[1].unreadCount, 1);
  assert.equal(received[1].item.id, created.id);

  assert.equal(store.markRead(alice, created.id), true);
  assert.equal(received[2].type, 'unread');
  assert.equal(received[2].unreadCount, 0);

  store.notify({
    recipientId: alice,
    actorId: bob,
    kind: 'friend_request',
    title: asNotificationTitle('@bob enviou pedido'),
    body: asNotificationBody('Confira sua timeline'),
    href: asNotificationHref('/timeline/'),
  });
  assert.equal(store.unreadCount(alice), 1);
  assert.equal(store.markAllRead(alice), 1);
  assert.equal(store.unreadCount(alice), 0);

  unsubscribe();
  assert.equal(store.subscriberCount(alice), 0);
  db.close();
});
