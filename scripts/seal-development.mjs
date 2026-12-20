import { existsSync, unlinkSync, writeFileSync } from 'node:fs';
import {
  decodeShareKey,
  encryptShares,
  publicBundle,
  readSharedPresets,
  sealPublicTools,
  sealWorkspace,
  shareBundle,
  teamBundle,
} from '../src/development/bundle.mjs';

const publicPacked = await sealPublicTools();
writeFileSync(publicBundle, publicPacked);
console.log('Public tools bundle ready in', publicBundle);

const password = process.env.TEAM_PREVIEW_PASSWORD;
if (!password?.trim() || (password.trim().length < 20 && process.env.TEAM_PREVIEW_ALLOW_SHORT !== 'true')) {
  throw new Error('Set a long random TEAM_PREVIEW_PASSWORD in .env.local (at least 20 characters).');
}
if (password.trim().length < 20) {
  console.warn('Short password override enabled. A public snapshot can be guessed offline.');
}
const encrypted = await sealWorkspace(password);
writeFileSync(teamBundle, encrypted);
console.log('Encrypted team preview ready in', teamBundle);

const shareKey = process.env.TEAM_SHARE_KEY?.trim();
if (shareKey) {
  decodeShareKey(shareKey);
  const presets = readSharedPresets();
  writeFileSync(shareBundle, encryptShares(encrypted, password, shareKey, presets));
  console.log('Encrypted share bundle ready in', shareBundle, 'with presets:', Object.keys(presets).join(', ') || '(none)');
} else if (existsSync(shareBundle)) {
  unlinkSync(shareBundle);
  console.log('Removed', shareBundle, '(TEAM_SHARE_KEY not set)');
}
