import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import packageJson from '../package.json' with { type: 'json' };

const fileName = `cifrario-text-${packageJson.version}.html`;
const html = readFileSync('dist/index.html');
const checksum = createHash('sha256').update(html).digest('hex');

rmSync('release', { recursive: true, force: true });
mkdirSync('release');
writeFileSync(`release/${fileName}`, html);
writeFileSync(`release/${fileName}.sha256`, `${checksum}  ${fileName}\n`);
