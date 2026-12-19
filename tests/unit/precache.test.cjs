// Stage 4 unit tests for the offline file list (written before scripts/lib/precache.mjs)
const test = require('node:test'); const assert = require('node:assert/strict');
const fs = require('node:fs'); const os = require('node:os'); const path = require('node:path');
let P; test.before(async () => { P = await import('../../scripts/lib/precache.mjs'); });

function tree() {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'hub-'));
  const put = (f, c) => { fs.mkdirSync(path.dirname(path.join(d, f)), { recursive: true }); fs.writeFileSync(path.join(d, f), c); };
  put('index.html', 'hub'); put('sw.js', 'old'); put('.hidden', 'x'); put('apps/a/index.html', 'a'); put('apps/a/data.js', 'd');
  put('apps/big/index.html', 'b'); put('apps/big/model.bin', Buffer.alloc(3000)); put('fonts/x.woff2', 'f');
  return d;
}

test('listFiles walks folders, skips hidden files and sw.js, sorted, with / separators', () => {
  const d = tree();
  assert.deepEqual(P.listFiles(d), ['apps/a/data.js', 'apps/a/index.html', 'apps/big/index.html', 'apps/big/model.bin', 'fonts/x.woff2', 'index.html']);
});

test('precacheUrls keeps small files, adds folder addresses, puts the hub first and last', () => {
  const d = tree(), files = P.listFiles(d);
  const { urls, skipped } = P.precacheUrls(files, f => fs.statSync(path.join(d, f)).size, 1000);
  assert.equal(urls[0], './'); assert.equal(urls[urls.length - 1], 'index.html');
  assert.ok(urls.includes('apps/a/') && urls.includes('apps/a/index.html') && urls.includes('apps/big/'));
  assert.ok(!urls.includes('apps/big/model.bin')); assert.deepEqual(skipped, ['apps/big/model.bin']);
  assert.equal(urls.filter(u => u === 'index.html').length, 1);
});

test('version changes when any file changes and not otherwise', () => {
  const d = tree(), files = P.listFiles(d), read = f => fs.readFileSync(path.join(d, f));
  const v1 = P.version(files, read), v2 = P.version(files, read);
  assert.equal(v1, v2); assert.match(v1, /^[0-9a-f]{12}$/);
  fs.writeFileSync(path.join(d, 'apps/a/data.js'), 'changed');
  assert.notEqual(P.version(files, read), v1);
});

test('render fills the template', () => {
  const out = P.render('V=__VERSION__;F=__FILES__;', 'abc', ['./', 'x']);
  assert.equal(out, 'V=abc;F=[\n "./",\n "x"\n];');
});
