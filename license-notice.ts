import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Plugin } from 'vite';

// Bundled through CSS, so they never show up as JavaScript modules.
const stylePackages = ['@fontsource-variable/inter', 'shadcn', 'tailwindcss', 'tw-animate-css'];

const readText = (path: string) => readFileSync(path, 'utf8').trim();

function describePackage(name: string) {
  const directory = join('node_modules', name);
  const { version, license } = JSON.parse(readText(join(directory, 'package.json')));
  const licenseFile = readdirSync(directory).find((file) => /^(licen[cs]e|ofl)/i.test(file));
  if (!licenseFile || !existsSync(join(directory, licenseFile))) {
    throw new Error(`No license file found for ${name}`);
  }
  return `${name} ${version} (${license})\n\n${readText(join(directory, licenseFile))}`;
}

// Puts the licenses inside the page, so every downloaded copy carries them.
export function licenseNotice(): Plugin {
  const packages = new Set(stylePackages);
  return {
    name: 'license-notice',
    apply: 'build',
    enforce: 'post',
    moduleParsed({ id }) {
      const match = id.match(/.*node_modules\/((?:@[^/]+\/)?[^/]+)\//);
      if (match) packages.add(match[1]);
    },
    generateBundle(_, bundle) {
      const page = bundle['index.html'];
      if (page?.type !== 'asset') return;
      const notice = [
        readText('NOTICE'),
        readText('LICENSE'),
        'This file also includes the following third-party software.',
        ...[...packages].sort().map(describePackage),
      ]
        .join('\n\n----\n\n')
        .replaceAll('--\x3e', '-- >');
      // After the charset declaration, which browsers only look for in the first 1024 bytes.
      page.source = String(page.source).replace(
        /<meta charset=[^>]*>/i,
        (charset) => `${charset}\n<!--\n${notice}\n-->`,
      );
    },
  };
}
