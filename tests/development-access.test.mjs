import assert from 'node:assert/strict';
import test from 'node:test';
import { encryptPreview } from '../src/development/bundle.mjs';

// Exercise the same Web Crypto API and wire format as the unlock page.
async function open(bytes, password) {
  const material = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
  const key = await crypto.subtle.deriveKey({
    name:'PBKDF2', salt:bytes.slice(0,16), hash:'SHA-256', iterations:600000,
  }, material, { name:'AES-GCM', length:256 }, false, ['decrypt']);
  const data = await crypto.subtle.decrypt({ name:'AES-GCM', iv:bytes.slice(16,28) }, key, bytes.slice(28));
  return JSON.parse(new TextDecoder().decode(data));
}

test('only an intact bundle and the correct password open the workspace', async () => {
  const password = crypto.randomUUID();
  const assets = {js:'// test preview',css:'body {margin:0}'};
  assert.throws(() => encryptPreview(assets,' '));
  const bytes = encryptPreview(assets,password);
  assert.deepEqual(await open(bytes,password),assets);
  assert.ok(!bytes.includes(password));
  assert.ok(!bytes.includes(assets.js));
  await assert.rejects(open(bytes,'wrong'), {name:'OperationError'});
  bytes[30] ^= 1;
  await assert.rejects(open(bytes,password), {name:'OperationError'});
});
