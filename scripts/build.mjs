// Writes www/sw.js: the list of files to keep offline and a version that changes when any file changes.
// The rules live in scripts/lib/precache.mjs (unit tested).
import fs from 'node:fs'; import path from 'node:path';
import { listFiles, precacheUrls, version, render } from './lib/precache.mjs';

const ROOT = 'www';
const BIG = 2 * 1024 * 1024;   // bigger files are not downloaded at install; they are kept after their first use
const files = listFiles(ROOT);
const size = f => fs.statSync(path.join(ROOT, f)).size;
const { urls, skipped, pre } = precacheUrls(files, size, BIG);
const ver = version(files, f => fs.readFileSync(path.join(ROOT, f)));
fs.writeFileSync(path.join(ROOT, 'sw.js'), render(fs.readFileSync('scripts/sw-template.js', 'utf8'), ver, urls));
const kb = list => (list.reduce((s, f) => s + size(f), 0) / 1024).toFixed(0);
console.log(`sw.js: version ${ver}, ${urls.length} addresses kept at install (${kb(pre)} KB of ${kb(files)} KB); kept on first use: ${skipped.join(', ') || 'none'}`);
