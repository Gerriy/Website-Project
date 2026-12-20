import { build } from 'esbuild';
import { randomBytes, pbkdf2Sync, createCipheriv } from 'node:crypto';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { deflateRawSync, inflateRawSync } from 'node:zlib';

const entryPoint = 'src/development/workspace.tsx';
export const teamBundle = 'src/development/team.bin';
export const shareBundle = 'src/development/shares.bin';
export const publicBundle = 'src/development/public.bin';
export const sharedPresetsDir = 'local/private-previews/shared';

// Public builds need neither the editable source nor a password.
export function hasPreview(localPassword) {
  return (localPassword?.trim() && existsSync(entryPoint)) || existsSync(teamBundle);
}

export function hasPublicTools() {
  return existsSync(entryPoint) || existsSync(publicBundle);
}

export async function buildWorkspaceAssets() {
  const { outputFiles } = await build({
    entryPoints: [entryPoint],
    bundle: true,
    minify: true,
    write: false,
    jsx: 'automatic',
    format: 'esm',
    target: 'es2022',
    outfile: 'workspace.js',
    define: { 'process.env.NODE_ENV': '"production"' },
  });
  const asset = ext => outputFiles.find(file => file.path.endsWith(ext)).text;
  return { js: asset('.js'), css: asset('.css') };
}

export async function sealPublicTools() {
  const assets = await buildWorkspaceAssets();
  return deflateRawSync(Buffer.from(JSON.stringify(assets), 'utf8'));
}

export async function publicToolsAssets(preferLive = false) {
  if ((preferLive && existsSync(entryPoint)) || (!existsSync(publicBundle) && existsSync(entryPoint))) {
    return buildWorkspaceAssets();
  }
  const raw = inflateRawSync(readFileSync(publicBundle));
  return JSON.parse(raw.toString('utf8'));
}

export async function previewBytes(localPassword) {
  if (localPassword?.trim() && existsSync(entryPoint)) return sealWorkspace(localPassword);
  return readFileSync(teamBundle);
}

export async function previewBundle(localPassword, localShareKey) {
  if (localPassword?.trim() && existsSync(entryPoint)) {
    const sealed = await sealWorkspace(localPassword);
    const shares = localShareKey?.trim()
      ? encryptShares(sealed, localPassword, localShareKey)
      : undefined;
    return { sealed, shares };
  }
  return {
    sealed: readFileSync(teamBundle),
    shares: existsSync(shareBundle) ? readFileSync(shareBundle) : undefined,
  };
}

// Keep every protected asset out of Astro's public client chunks. Only this
// encrypted payload and the small unlock screen go into a Pages deployment.
export async function sealWorkspace(password) {
  const assets = await buildWorkspaceAssets();
  return encryptPreview(assets, password);
}

function aesSeal(key, content) {
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', key, iv);
  return Buffer.concat([iv, cipher.update(content), cipher.final(), cipher.getAuthTag()]);
}

export function encryptPreview(assets, password) {
  if (!password?.trim()) throw new Error('A preview password is required.');
  const content = JSON.stringify(assets);
  const salt = randomBytes(16);
  const key = pbkdf2Sync(password, salt, 600000, 32, 'sha256');
  return Buffer.concat([salt, aesSeal(key, content)]);
}

export function decodeShareKey(shareKey) {
  if (!shareKey?.trim()) throw new Error('A 32-byte base64url share key is required.');
  const bytes = Buffer.from(shareKey.trim(), 'base64url');
  if (bytes.length !== 32) throw new Error('TEAM_SHARE_KEY must decode to 32 random bytes.');
  return { text: bytes.toString('base64url'), bytes };
}

export function readSharedPresets(dir = sharedPresetsDir) {
  if (!existsSync(dir)) return {};
  const presets = {};
  for (const name of readdirSync(dir).sort()) {
    if (!name.endsWith('.json')) continue;
    const id = name.slice(0, -5);
    presets[id] = JSON.stringify(JSON.parse(readFileSync(join(dir, name), 'utf8')));
  }
  return presets;
}

// Wrap the derived team key and any named preset layouts under a separate
// 256-bit capability key so share links never reveal TEAM_PREVIEW_PASSWORD.
export function encryptShares(teamBytes, password, shareKey, presets = readSharedPresets()) {
  if (!password?.trim()) throw new Error('A preview password is required.');
  if (!Buffer.isBuffer(teamBytes) || teamBytes.length < 44) throw new Error('A valid sealed team bundle is required.');
  const { bytes: shareKeyBytes } = decodeShareKey(shareKey);
  const teamKey = pbkdf2Sync(password, teamBytes.subarray(0, 16), 600000, 32, 'sha256');
  const slotA = aesSeal(teamKey, shareKeyBytes);
  const slotB = aesSeal(shareKeyBytes, JSON.stringify({
    key: teamKey.toString('base64'),
    presets,
  }));
  return Buffer.concat([slotA, slotB]);
}
