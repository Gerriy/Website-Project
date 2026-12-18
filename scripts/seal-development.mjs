import { writeFileSync } from 'node:fs';
import { sealWorkspace, teamBundle } from '../src/development/bundle.mjs';

const password = process.env.TEAM_PREVIEW_PASSWORD;
if (!password || password.trim().length < 20) {
  throw new Error('Set a long random TEAM_PREVIEW_PASSWORD in .env.local (at least 20 characters).');
}
const encrypted = await sealWorkspace(password);
writeFileSync(teamBundle, encrypted);
console.log('Encrypted team preview ready in', teamBundle);
