import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';
import { licenseNotice } from './license-notice';
import { version } from './package.json';

// Embedded so the downloaded single-file copy keeps its tab icon.
const inlineFavicon: Plugin = {
  name: 'inline-favicon',
  transformIndexHtml: {
    order: 'pre',
    handler(html) {
      const svg = readFileSync(new URL('./src/assets/favicon.svg', import.meta.url), 'utf8');
      return html.replace('/src/assets/favicon.svg', `data:image/svg+xml,${encodeURIComponent(svg)}`);
    },
  },
};

const contentSecurityPolicy: Plugin = {
  name: 'content-security-policy',
  apply: 'build',
  enforce: 'post',
  generateBundle(_, bundle) {
    const page = bundle['index.html'];
    if (page?.type !== 'asset') return;
    const html = String(page.source);
    const hashes = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)].map(
      ([, script]) => `'sha256-${createHash('sha256').update(script).digest('base64')}'`,
    );
    const policy = `default-src 'self'; script-src ${hashes.join(' ')}; style-src 'unsafe-inline'; img-src 'self' data:; font-src data:; connect-src 'none'; worker-src 'self'; base-uri 'none'; form-action 'none'`;
    page.source = html.replace('<head>', `<head><meta http-equiv="Content-Security-Policy" content="${policy}">`);
  },
};

export default defineConfig({
  plugins: [react(), tailwindcss(), inlineFavicon, viteSingleFile(), contentSecurityPolicy, licenseNotice()],
  define: { __APP_VERSION__: JSON.stringify(version) },
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
});
