#!/usr/bin/env node
// Puts a build of Irgendwo into irgendwo/, ready to commit.
//   node update-irgendwo.mjs <path to the game's dist folder>
// The game's model files (dist/models/*.bin) are about 420 MB. They are stored compressed here, at about a quarter of that,
// because GitHub Pages sends such files as they are. A few lines added to index.html unpack them while they arrive.
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const from = resolve(process.argv[2] ?? ''), to = join(dirname(fileURLToPath(import.meta.url)), 'irgendwo');
if (!process.argv[2] || !existsSync(join(from, 'index.html')) || !existsSync(join(from, 'models'))) { console.error('Usage: node update-irgendwo.mjs <path to the game\'s dist folder>'); process.exit(1); }

rmSync(to, { recursive: true, force: true }); mkdirSync(join(to, 'models'), { recursive: true });
const all = createHash('sha256'); let size = 0;
for (const f of readdirSync(join(from, 'models')).sort()) {
  const data = readFileSync(join(from, 'models', f)); all.update(f).update(data);
  if (f.endsWith('.bin')) writeFileSync(join(to, 'models', `${f}.gz`), gzipSync(data, { level: 9 })); else cpSync(join(from, 'models', f), join(to, 'models', f));
  size += statSync(join(to, 'models', f.endsWith('.bin') ? `${f}.gz` : f)).size;
}
const version = all.digest('hex').slice(0, 10); // in every address, so that no browser mixes the models of two versions
const unpack = `<script>
{ const get = window.fetch.bind(window), models = new URL('models/', document.baseURI).href;
  window.fetch = async (what, how) => {
    const url = String(what?.url ?? what); if (!url.startsWith(models)) return get(what, how);
    if (!url.endsWith('.bin')) return get(url + '?v=${version}', how);
    const r = await get(url + '.gz?v=${version}', how); return r.ok ? new Response(r.body.pipeThrough(new DecompressionStream('gzip'))) : r;
  }; }
</script>
`;
const page = readFileSync(join(from, 'index.html'), 'utf8'), at = page.indexOf('<style'); if (at < 0) throw new Error('index.html has no <style> to put the script before');
writeFileSync(join(to, 'index.html'), page.slice(0, at) + unpack + page.slice(at));
console.log(`irgendwo/ is ready: ${readdirSync(join(to, 'models')).length} model files, ${(size / 1e6).toFixed(0)} MB, version ${version}`);
