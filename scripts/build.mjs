// Writes www/sw.js with the list of every file to keep offline and a version that changes when any file changes.
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
const ROOT = 'www', SKIP = new Set(['sw.js']);
// Files bigger than this are not downloaded at install time; they are kept offline after their first use instead.
const BIG = 2 * 1024 * 1024;
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => {
  const p = path.join(d, e.name);
  if (e.name.startsWith('.')) return [];
  return e.isDirectory() ? walk(p) : [p];
});
const files = walk(ROOT).map(p => path.relative(ROOT, p).split(path.sep).join('/')).filter(p => !SKIP.has(p)).sort();
const h = crypto.createHash('sha256');
for (const f of files) { h.update(f); h.update(fs.readFileSync(path.join(ROOT, f))); }
const version = h.digest('hex').slice(0, 12);
// Folders are fetched as "apps/x/" so cache those addresses too, not only ".../index.html"
const pre = files.filter(f => fs.statSync(path.join(ROOT, f)).size <= BIG);
const urls = ['./', ...pre.flatMap(f => f.endsWith('/index.html') ? [f.slice(0, -10), f] : [f]).filter(f => f !== 'index.html'), 'index.html'];
const sw = fs.readFileSync('scripts/sw-template.js', 'utf8').replace('__VERSION__', version).replace('__FILES__', JSON.stringify(urls, null, 1));
fs.writeFileSync(path.join(ROOT, 'sw.js'), sw);
const kb = files.reduce((s, f) => s + fs.statSync(path.join(ROOT, f)).size, 0) / 1024;
const preKb = pre.reduce((s, f) => s + fs.statSync(path.join(ROOT, f)).size, 0) / 1024;
console.log(`sw.js: version ${version}, ${urls.length} addresses kept at install (${preKb.toFixed(0)} KB of ${kb.toFixed(0)} KB); bigger files cached on first use: ${files.filter(f => !pre.includes(f)).join(', ') || 'none'}`);
