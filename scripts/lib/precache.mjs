// Offline file list for the service worker (stage 3 unit, tested in tests/unit/precache.test.cjs)
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';

/** Every file under root, as sorted "a/b.js" paths; hidden files and sw.js itself left out */
export function listFiles(root) {
  const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => {
    if (e.name.startsWith('.')) return [];
    const p = path.join(d, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });
  return walk(root).map(p => path.relative(root, p).split(path.sep).join('/')).filter(f => f !== 'sw.js').sort();
}

/** Addresses to keep at install: files up to `big` bytes, plus "folder/" for each folder index.html; the hub first and last */
export function precacheUrls(files, sizeOf, big) {
  const pre = files.filter(f => sizeOf(f) <= big), skipped = files.filter(f => sizeOf(f) > big);
  const urls = ['./', ...pre.flatMap(f => f.endsWith('/index.html') ? [f.slice(0, -10), f] : [f]).filter(f => f !== 'index.html'), 'index.html'];
  return { urls, skipped, pre };
}

/** 12-character version that changes when any file name or content changes */
export function version(files, read) {
  const h = crypto.createHash('sha256');
  for (const f of files) { h.update(f); h.update(read(f)); }
  return h.digest('hex').slice(0, 12);
}

export function render(template, ver, urls) {
  return template.replace('__VERSION__', ver).replace('__FILES__', JSON.stringify(urls, null, 1));
}
