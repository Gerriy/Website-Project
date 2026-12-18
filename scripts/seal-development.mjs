import { existsSync, unlinkSync, writeFileSync } from 'node:fs';
import {
  decodeShareKey,
  encryptShares,
  readSharedPresets,
  sealWorkspace,
  shareBundle,
  teamBundle,
} from '../src/development/bundle.mjs';

const password = process.env.TEAM_PREVIEW_PASSWORD;
if (!password || password.trim().length < 20) {
  throw new Error('Set a long random TEAM_PREVIEW_PASSWORD in .env.local (at least 20 characters).');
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
