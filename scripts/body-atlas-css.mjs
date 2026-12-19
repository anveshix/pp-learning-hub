// Builds www/apps/body-atlas/tw.css from the classes the page uses (replaces the online Tailwind script, so it works offline)
import { execFileSync } from 'node:child_process'; import fs from 'node:fs';
fs.writeFileSync('/tmp/tw-in.css', '@tailwind base;\n@tailwind components;\n@tailwind utilities;\n');
fs.writeFileSync('/tmp/tw.config.cjs', `module.exports={content:['${process.cwd()}/www/apps/body-atlas/index.html'],theme:{extend:{}},plugins:[]}`);
execFileSync('npx', ['tailwindcss', '-c', '/tmp/tw.config.cjs', '-i', '/tmp/tw-in.css', '-o', 'www/apps/body-atlas/tw.css', '--minify'], { stdio: 'inherit' });
