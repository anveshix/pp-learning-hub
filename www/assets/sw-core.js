/* Service worker rules (stage 3 unit, tested in tests/unit/sw-core.test.cjs).
   Loaded by sw.js with importScripts, and by Node tests with require. */
(function (root) {
  'use strict';
  var PREFIX = 'pp-hub-';
  /* Only same-site GET requests; links to other sites go straight to the network */
  function handles(req, origin) { return req.method === 'GET' && new URL(req.url).origin === origin; }
  /* Caches of older versions of this hub (caches of other apps are left alone) */
  function oldCaches(keys, current) { return keys.filter(function (k) { return k.indexOf(PREFIX) === 0 && k !== current; }); }
  /* Cache first; otherwise fetch and keep a good answer; offline pages fall back to the hub */
  async function respond(req, env) {
    var cache = env.cache, hit = await cache.match(req, { ignoreSearch: true });
    if (hit) return hit;
    try {
      var res = await env.fetch(req);
      if (res && res.ok && res.type === 'basic') await cache.put(req, res.clone());
      return res;
    } catch (err) {
      if (req.mode === 'navigate') { var hub = await cache.match('./'); if (hub) return hub; }
      return env.error ? env.error() : Response.error();
    }
  }
  var api = { PREFIX: PREFIX, handles: handles, oldCaches: oldCaches, respond: respond };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.SWCore = api;
})(typeof self !== 'undefined' ? self : this);
