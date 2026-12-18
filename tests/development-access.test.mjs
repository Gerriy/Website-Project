import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import test from 'node:test';
import { encryptPreview, encryptShares } from '../src/development/bundle.mjs';

// Exercise the same Web Crypto API and wire format as the unlock page.
async function derivePasswordKey(bytes, password) {
  const material = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({
    name: 'PBKDF2', salt: bytes.slice(0, 16), hash: 'SHA-256', iterations: 600000,
  }, material, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
}

async function open(bytes, password) {
  const key = await derivePasswordKey(bytes, password);
  const data = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes.slice(16, 28) }, key, bytes.slice(28));
  return JSON.parse(new TextDecoder().decode(data));
}

async function openWithShareKey(teamBytes, shareBytes, shareKeyText) {
  const rawShare = Buffer.from(shareKeyText, 'base64url');
  const shareCryptoKey = await crypto.subtle.importKey('raw', rawShare, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
  const slotB = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: shareBytes.slice(60, 72) }, shareCryptoKey, shareBytes.slice(72));
  const envelope = JSON.parse(new TextDecoder().decode(slotB));
  const teamCryptoKey = await crypto.subtle.importKey(
    'raw', Buffer.from(envelope.key, 'base64'), { name: 'AES-GCM', length: 256 }, false, ['decrypt'],
  );
  const data = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: teamBytes.slice(16, 28) }, teamCryptoKey, teamBytes.slice(28));
  return { assets: JSON.parse(new TextDecoder().decode(data)), presets: envelope.presets };
}

test('only an intact bundle and the correct password open the workspace', async () => {
  const password = crypto.randomUUID();
  const assets = { js: '// test preview', css: 'body {margin:0}' };
  assert.throws(() => encryptPreview(assets, ' '));
  const bytes = encryptPreview(assets, password);
  assert.deepEqual(await open(bytes, password), assets);
  assert.ok(!bytes.includes(password));
  assert.ok(!bytes.includes(assets.js));
  await assert.rejects(open(bytes, 'wrong'), { name: 'OperationError' });
  bytes[30] ^= 1;
  await assert.rejects(open(bytes, password), { name: 'OperationError' });
});

test('capability share key unlocks preset layouts without exposing password or plaintext', async () => {
  const password = crypto.randomUUID();
  const shareKey = randomBytes(32).toString('base64url');
  const assets = { js: '// builder bundle', css: '.builder{display:grid}' };
  const presets = { 'stall-demo': '{"format":"mastadan-stall","version":1}' };
  const teamBytes = encryptPreview(assets, password);
  const shareBytes = encryptShares(teamBytes, password, shareKey, presets);

  assert.ok(!shareBytes.includes(password));
  assert.ok(!shareBytes.includes('stall-demo'));
  assert.ok(!shareBytes.includes('mastadan-stall'));

  const shared = await openWithShareKey(teamBytes, shareBytes, shareKey);
  assert.deepEqual(shared.assets, assets);
  assert.deepEqual(shared.presets, presets);

  const pwKey = await derivePasswordKey(teamBytes, password);
  const unwrapped = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: shareBytes.slice(0, 12) }, pwKey, shareBytes.slice(12, 60));
  assert.equal(Buffer.from(unwrapped).toString('base64url'), shareKey);

  const wrongShareKey = randomBytes(32).toString('base64url');
  await assert.rejects(openWithShareKey(teamBytes, shareBytes, wrongShareKey), { name: 'OperationError' });
  shareBytes[75] ^= 1;
  await assert.rejects(openWithShareKey(teamBytes, shareBytes, shareKey), { name: 'OperationError' });
});
