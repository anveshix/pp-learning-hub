// Browser checks for the hub and every app: phone and desktop sizes, no errors, no outside requests,
// the main flows of each app, and that everything opens with the network switched off.
// Run: npm test   (set CHROME_PATH to use a Chrome that is already installed)
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import fs from 'node:fs';

const PORT = 8091, BASE = `http://localhost:${PORT}/`;
const server = spawn(process.execPath, ['scripts/serve.mjs', String(PORT)], { stdio: 'ignore' });
await new Promise(r => setTimeout(r, 600));
const launch = { headless: true };
if (process.env.CHROME_PATH) { launch.executablePath = process.env.CHROME_PATH; launch.args = (process.env.CHROME_ARGS || '').split(' ').filter(Boolean); }
const browser = await chromium.launch(launch);
fs.mkdirSync('tests/shots', { recursive: true });

let failed = 0;
const ok = (cond, msg) => { console.log(`${cond ? '  ✓' : '  ✗'} ${msg}`); if (!cond) failed++; };
const PAGES = ['', 'apps/jeevant-paath/', 'apps/vigyan-atlas/', 'apps/body-atlas/', 'apps/edu-xr/', 'apps/edu-xr/lab.html', 'apps/edu-xr/studio.html', 'apps/jugaad-lab/', 'apps/clock-buddy/', 'apps/chai-correlation/', 'apps/pahad-panchhi/'];

async function open(ctx, path) {
  const page = await ctx.newPage(), errors = [], outside = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/WebGL|GPU|GL_/i.test(m.text())) errors.push(m.text()); });
  page.on('request', r => { const u = r.url(); if (!u.startsWith(BASE) && !u.startsWith('data:') && !u.startsWith('blob:')) outside.push(u); });
  await page.goto(BASE + path, { waitUntil: 'load' });
  await page.waitForTimeout(700);
  return { page, errors, outside };
}
const layout = page => page.evaluate(() => ({
  overflow: document.documentElement.scrollWidth - innerWidth,
  credit: /PP Creations/.test(document.body.innerText + document.body.innerHTML) && /Paras Pranav/.test(document.body.innerText + document.body.innerHTML),
  home: !!document.querySelector('a[href="../../"],a[href="index.html"]'),
  tiny: [...document.querySelectorAll('button,a,input,select')].filter(e => { const b = e.getBoundingClientRect(); return b.width && b.height && b.right > 0 && getComputedStyle(e).visibility !== 'hidden' && (b.height < 30 || b.width < 30) && !e.closest('label'); }).map(e => (e.textContent || e.getAttribute('aria-label') || e.tagName).trim().slice(0, 24))
}));

for (const [w, h, label] of [[375, 740, 'phone'], [1280, 800, 'desktop']]) {
  console.log(`\n# ${label} ${w}px`);
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: w < 500, isMobile: w < 500 });
  for (const p of PAGES) {
    const { page, errors, outside } = await open(ctx, p);
    if (p === 'apps/jugaad-lab/') { await page.click('.bandbtn[data-band="1"]'); await page.click('#startBtn'); await page.waitForTimeout(300); }
    const L = await layout(page);
    const name = p || 'hub';
    ok(errors.length === 0, `${name}: no errors ${errors.length ? JSON.stringify(errors.slice(0, 3)) : ''}`);
    ok(outside.length === 0, `${name}: nothing loaded from other sites ${outside.slice(0, 2).join(' ')}`);
    ok(L.overflow <= 1, `${name}: fits the screen width (overflow ${L.overflow}px)`);
    ok(L.credit, `${name}: credit line in the footer`);
    if (p) ok(L.home, `${name}: has a link back to all apps`);
    ok(L.tiny.length === 0, `${name}: tap targets at least 30px ${L.tiny.join(', ')}`);
    await page.screenshot({ path: `tests/shots/${name.replace(/\W+/g, '_')}_${w}.png` });
    await page.close();
  }
  await ctx.close();
}

console.log('\n# Jeevant Paath');
{
  const ctx = await browser.newContext({ viewport: { width: 375, height: 740 }, hasTouch: true, isMobile: true });
  const { page, errors, outside } = await open(ctx, 'apps/jeevant-paath/');
  await page.waitForTimeout(800);
  const lib = await page.evaluate(() => !document.getElementById('v-lib').hidden);
  ok(lib, 'opens on the lesson library away from claude.ai');
  const n = await page.evaluate(async () => (await (await fetch('lessons/index.json')).json()).length);
  ok(n === 13, `${n} published lessons listed`);
  await page.goto(BASE + 'apps/jeevant-paath/#L-law-of-demand-o5ut'); await page.waitForTimeout(4500);
  let three = false; for (const f of page.frames()) { try { if (await f.evaluate(() => typeof THREE === 'object' && document.querySelectorAll('canvas').length > 0)) three = true; } catch (e) {} }
  ok(three, 'a lesson opens its 3D scene with the local copy of three.js');
  ok(outside.length === 0, `nothing loaded from other sites ${outside.slice(0, 2).join(' ')}`);
  ok(errors.length === 0, `no errors ${JSON.stringify(errors.slice(0, 3))}`);
  await ctx.close();
}

console.log('\n# Jugaad Lab play');
{
  const ctx = await browser.newContext({ viewport: { width: 375, height: 740 }, hasTouch: true, isMobile: true });
  const { page, errors } = await open(ctx, 'apps/jugaad-lab/');
  ok(await page.isVisible('#dIntro'), 'class picker opens first');
  await page.click('#startBtn'); ok(await page.isVisible('#dIntro'), 'cannot start without picking a class');
  await page.click('.bandbtn[data-band="2"]'); await page.fill('#nameIn', 'Test'); await page.click('#startBtn');
  await page.click('.chip[data-id="earth"]'); await page.click('.chip[data-id="water"]');
  await page.waitForSelector('#dCard[open]', { timeout: 4000 }).catch(() => {});
  ok(await page.isVisible('#dCard[open]'), 'earth + water discovers something and shows its fact card');
  ok((await page.textContent('#nFound')) === '1', 'discovery counter goes to 1');
  await page.click('#dCard [data-close]');
  await page.click('.chip[data-id="air"]'); await page.click('.chip[data-id="sky"]'); await page.waitForTimeout(900);
  ok(await page.isVisible('#inventBtn'), 'a pair that does not mix offers "Invent it"');
  await page.click('#slotB'); await page.click('#inventBtn'); await page.waitForTimeout(200);
  ok(!(await page.isVisible('#dInvent[open]')), 'invent with an emptied slot is blocked instead of crashing');
  await page.click('.chip[data-id="sky"]'); await page.waitForTimeout(900);
  await page.click('#inventBtn'); await page.fill('#invName', 'Sky fan'); await page.click('#invSave');
  ok(/Sky fan/.test(await page.textContent('#invList')), 'invention is saved to My jugaad');
  await page.click('#hintBtn'); ok((await page.textContent('#mHint')).length > 5, 'hint button gives a hint');
  await page.click('.tab[data-v="mis"]'); await page.click('#shareBtn'); await page.waitForTimeout(300);
  await page.reload(); await page.waitForTimeout(500);
  ok((await page.textContent('#nFound')) === '1' && !(await page.isVisible('#dIntro')), 'progress is kept after reload');
  page.once('dialog', d => d.accept());
  await page.click('#setBtn'); await page.click('#resetBtn'); await page.waitForTimeout(300);
  ok((await page.textContent('#nFound')) === '0' && await page.isVisible('#dIntro'), 'New player clears progress and asks for a class again');
  ok(errors.length === 0, `no errors while playing ${JSON.stringify(errors.slice(0, 3))}`);
  await ctx.close();
}

console.log('\n# Clock Buddy');
{
  const ctx = await browser.newContext({ viewport: { width: 375, height: 740 }, hasTouch: true, isMobile: true });
  const { page, errors } = await open(ctx, 'apps/clock-buddy/');
  ok((await page.textContent('#quote')).length > 5, 'live clock shows a quote');
  const t1 = await page.getAttribute('#liveDial .s', 'd'); await page.waitForTimeout(1200);
  ok(t1 !== await page.getAttribute('#liveDial .s', 'd'), 'second hand moves');
  await page.click('.tab[data-v="read"]');
  ok((await page.$$('.opt')).length === 3, 'reading practice gives 3 answers');
  await page.click('.opt'); ok(/(Right|Not quite)/.test(await page.textContent('#fbRead')), 'an answer gets feedback');
  await page.click('.tab[data-v="set"]');
  await page.click('#lvSet .lv[data-lv="3"]');
  // brute force: step 5 minutes at a time until Check says Perfect (at most 144 steps)
  let solved = false;
  for (let i = 0; i < 145 && !solved; i++) {
    await page.click('#checkSet'); solved = /Perfect/.test(await page.textContent('#fbSet'));
    if (!solved) await page.click('[data-step="5"]');
  }
  ok(solved, 'setting the clock to the asked time is marked correct');
  // drag the minute hand a full turn: the hour should move on by one
  const box = await page.locator('#setDial').boundingBox(); const cx = box.x + box.width / 2, cy = box.y + box.height / 2, r = box.width * .38;
  await page.click('#nextSet');
  const before = await page.getAttribute('#setDial', 'aria-label');
  await page.mouse.move(cx, cy - r); await page.mouse.down();
  for (let a = 0; a <= 360; a += 15) await page.mouse.move(cx + r * Math.sin(a * Math.PI / 180), cy - r * Math.cos(a * Math.PI / 180));
  await page.mouse.up();
  const after = await page.getAttribute('#setDial', 'aria-label');
  ok(/at 1:00/.test(after) && /at 12:00/.test(before), `dragging the long hand once round moves the hour on (${before.split(' ').pop()} → ${after.split(' ').pop()})`);
  ok(errors.length === 0, `no errors ${JSON.stringify(errors.slice(0, 3))}`);
  await ctx.close();
}

console.log('\n# Chai stall');
{
  const ctx = await browser.newContext({ viewport: { width: 375, height: 740 }, hasTouch: true, isMobile: true });
  const { page, errors } = await open(ctx, 'apps/chai-correlation/');
  const stories = await page.$$('.stories button');
  ok(stories.length >= 2, `${stories.length} stories to pick`);
  await stories[1].click(); await page.waitForTimeout(600);
  ok(/r\s*=/.test(await page.innerText('body')), 'shows r after switching story');
  ok(errors.length === 0, `no errors ${JSON.stringify(errors.slice(0, 3))}`);
  await ctx.close();
}

console.log('\n# Offline');
{
  const ctx = await browser.newContext({ viewport: { width: 375, height: 740 } });
  const { page } = await open(ctx, '');
  const ready = await page.evaluate(async () => { const r = await navigator.serviceWorker.ready; return !!r.active; });
  ok(ready, 'service worker is active');
  await page.waitForFunction(async () => (await (await caches.open((await caches.keys())[0])).keys()).length > 40, null, { timeout: 15000 }).catch(() => {});
  const n = await page.evaluate(async () => { const k = await caches.keys(); return k.length ? (await (await caches.open(k[0])).keys()).length : 0; });
  ok(n > 40, `${n} files kept for offline use`);
  await ctx.setOffline(true);
  for (const p of PAGES) {
    const res = await page.goto(BASE + p).catch(e => null);
    const title = await page.title().catch(() => '');
    ok(res && res.ok() && title.length > 3, `opens offline: ${p || 'hub'} (${title})`);
  }
  await ctx.close();
}

await browser.close(); server.kill();
console.log(failed ? `\n${failed} check(s) failed` : '\nAll checks passed');
process.exit(failed ? 1 : 0);
