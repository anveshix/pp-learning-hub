// Copies the woff2 files the apps need from @fontsource into www/fonts and writes www/fonts/fonts.css
import fs from 'node:fs'; import path from 'node:path';
const want = [['hind',['400','500','600','700']],['yatra-one',['400']],['noto-sans',['400','500','600']],['noto-sans-devanagari',['400','500','600']],['sora',['600','700']],['kalam',['400','700']],['mukta',['400','600']],['cormorant-garamond',['600-italic']],['tiro-devanagari-hindi',['400']]];
const keep = /(latin|latin-ext|devanagari)-/;
let css = '/* Self-hosted fonts (SIL Open Font License), so the apps work offline */\n';
for (const [fam, ws] of want) for (const w of ws) {
  const dir = `node_modules/@fontsource/${fam}`;
  const src = fs.readFileSync(`${dir}/${w}.css`, 'utf8');
  for (const block of src.match(/@font-face\s*{[^}]*}/g)) {
    const m = block.match(/url\(\.\/files\/([^)]+\.woff2)\)/); if (!m || !keep.test(m[1]) || /cyrillic|greek|vietnamese/.test(m[1])) continue;
    fs.copyFileSync(`${dir}/files/${m[1]}`, `www/fonts/${m[1]}`);
    css += block.replace(/src:[^;]+;/, `src:url(${m[1]}) format('woff2');`) + '\n';
  }
}
fs.writeFileSync('www/fonts/fonts.css', css);
console.log(fs.readdirSync('www/fonts').length, 'font files');
