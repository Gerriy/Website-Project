import { build } from 'esbuild';
import { randomBytes, pbkdf2Sync, createCipheriv } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';

const entryPoint = 'src/development/workspace.tsx';
export const teamBundle = 'src/development/team.bin';

// Public builds need neither the editable source nor a password.
export function hasPreview(localPassword) {
  return (localPassword?.trim() && existsSync(entryPoint)) || existsSync(teamBundle);
}

export async function previewBytes(localPassword) {
  if (localPassword?.trim() && existsSync(entryPoint)) return sealWorkspace(localPassword);
  return readFileSync(teamBundle);
}

// Keep every protected asset out of Astro's public client chunks. Only this
// encrypted payload and the small unlock screen go into a Pages deployment.
export async function sealWorkspace(password) {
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
  return encryptPreview({ js: asset('.js'), css: asset('.css') }, password);
}

export function encryptPreview(assets, password) {
  if (!password?.trim()) throw new Error('A preview password is required.');
  const content = JSON.stringify(assets);
  const salt = randomBytes(16);
  const iv = randomBytes(12);
  const key = pbkdf2Sync(password, salt, 600000, 32, 'sha256');
  const cipher = createCipheriv('aes-256-gcm', key, iv);
  return Buffer.concat([salt, iv, cipher.update(content), cipher.final(), cipher.getAuthTag()]);
}
