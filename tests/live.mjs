// Runs the real checker (lib/check.js) against live pages from Node.
// Run:  npm i --no-save jsdom  &&  node tests/live.mjs <pageUrl> <target> [<pageUrl> <target> ...]
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const here = path.dirname(fileURLToPath(import.meta.url));
const { JSDOM } = createRequire(import.meta.url)('jsdom');
globalThis.DOMParser = new JSDOM('').window.DOMParser;
vm.runInThisContext(fs.readFileSync(path.join(here, '../lib/core.js'), 'utf8'));
const { checkPage } = await import('../lib/check.js');

const args = process.argv.slice(2);
for (let i = 0; i < args.length; i += 2) {
  const t0 = Date.now();
  const r = await checkPage(args[i], globalThis.DFNF.parseTarget(args[i + 1]));
  console.log(`\n${args[i]}  ->  ${args[i + 1]}   [${Date.now() - t0} ms]`);
  console.log(`  status: ${r.status}  http: ${r.http}  links on page: ${r.totalLinks}  ext dofollow/nofollow: ${r.extFollow}/${r.extNofollow}`);
  for (const m of r.matches.slice(0, 4)) console.log(`   - ${m.follow ? 'DOFOLLOW' : 'NOFOLLOW'}  rel="${m.rel}"  "${m.text.slice(0, 50)}"  ${m.href.slice(0, 80)}`);
  if (r.matches.length > 4) console.log(`   … ${r.matches.length - 4} more`);
  if (r.notes.length) console.log('  notes: ' + r.notes.join(' · '));
}
