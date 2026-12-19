// Stage 4 unit tests for the service worker rules (written before www/assets/sw-core.js)
const test = require('node:test'); const assert = require('node:assert/strict');
const C = require('../../www/assets/sw-core.js');
const ORIGIN = 'https://site.example';
const req = (url, method = 'GET', mode = 'no-cors') => ({ url, method, mode });

test('only same-site GET requests are handled', () => {
  assert.equal(C.handles(req(ORIGIN + '/apps/a/'), ORIGIN), true);
  assert.equal(C.handles(req(ORIGIN + '/x', 'POST'), ORIGIN), false);
  assert.equal(C.handles(req('https://cdn.example/three.js'), ORIGIN), false);
});

test('old caches of this hub are removed, other caches are left alone', () => {
  assert.deepEqual(C.oldCaches(['pp-hub-1', 'pp-hub-2', 'other-app', 'pp-hub-3'], 'pp-hub-3'), ['pp-hub-1', 'pp-hub-2']);
});

function fakeCache(entries = {}) {
  const store = new Map(Object.entries(entries));
  return { store, match: async (r) => store.get(typeof r === 'string' ? r : r.url) || undefined, put: async (r, res) => { store.set(r.url, res); } };
}
const ok = (body) => ({ ok: true, type: 'basic', body, clone() { return this; } });

test('cache first: a kept file is answered without the network', async () => {
  const cache = fakeCache({ [ORIGIN + '/a.js']: ok('kept') }); let netCalls = 0;
  const res = await C.respond(req(ORIGIN + '/a.js'), { cache, fetch: async () => { netCalls++; return ok('net'); } });
  assert.equal(res.body, 'kept'); assert.equal(netCalls, 0);
});

test('a file not kept yet is fetched and then kept', async () => {
  const cache = fakeCache();
  const res = await C.respond(req(ORIGIN + '/big.bin'), { cache, fetch: async () => ok('net') });
  assert.equal(res.body, 'net'); assert.equal(cache.store.get(ORIGIN + '/big.bin').body, 'net');
});

test('a failed answer from the network is not kept', async () => {
  const cache = fakeCache();
  await C.respond(req(ORIGIN + '/missing'), { cache, fetch: async () => ({ ok: false, type: 'basic', clone() { return this; } }) });
  assert.equal(cache.store.size, 0);
});

test('offline: a page falls back to the hub, other files fail cleanly', async () => {
  const cache = fakeCache({ './': ok('hub') }); const offline = async () => { throw new Error('offline'); };
  const errorRes = { error: true };
  assert.equal((await C.respond(req(ORIGIN + '/apps/new/', 'GET', 'navigate'), { cache, fetch: offline, error: () => errorRes })).body, 'hub');
  assert.equal(await C.respond(req(ORIGIN + '/x.js'), { cache, fetch: offline, error: () => errorRes }), errorRes);
  assert.equal(await C.respond(req(ORIGIN + '/apps/new/', 'GET', 'navigate'), { cache: fakeCache(), fetch: offline, error: () => errorRes }), errorRes);
});
