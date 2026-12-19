// Run after changing assets/icon.svg: node scripts/icons.mjs, then npx @capacitor/assets generate --android
// Renders assets/icon.svg to the PNG icons the web app and Android build need (uses the test browser)
import fs from 'node:fs';
import { chromium as pw } from 'playwright';
const svg = fs.readFileSync('assets/icon.svg','utf8');
const b = await pw.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const p = await b.newPage();
const shot = async (size, out, pad=0, bg='#24392f') => {
  await p.setViewportSize({ width: size, height: size });
  const inner = size - pad*2;
  await p.setContent(`<body style="margin:0;background:${bg}"><div style="padding:${pad}px">${svg.replace('<svg ', `<svg width="${inner}" height="${inner}" `)}</div></body>`);
  await p.screenshot({ path: out, clip: { x:0, y:0, width:size, height:size } });
};
await shot(192,'www/icons/icon-192.png'); await shot(512,'www/icons/icon-512.png');
await shot(512,'www/icons/maskable-512.png',52); await shot(180,'www/icons/apple-touch-icon.png');
await shot(1024,'assets/icon-only.png'); await shot(1024,'assets/icon-foreground.png',190); await shot(2732,'assets/splash.png',1066); await shot(2732,'assets/splash-dark.png',1066);
await b.close(); console.log('icons done');
