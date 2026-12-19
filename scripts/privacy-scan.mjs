// Stage 5 check before anything goes public: no secrets, no signing keys, no private words in tracked files.
// Private words (town, school, people) are never stored in the repo. They come from the PRIVACY_WORDS
// environment variable (comma separated, e.g. a GitHub Actions secret) or a local, git-ignored .privacy-words file.
// Run: node scripts/privacy-scan.mjs        Exit code 1 means something must be fixed.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';

const files = execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8' }).split('\0').filter(Boolean);
const BIG_DATA = /atlas\.bin\.txt$/;                              // base64 model data: random letters, words cannot hide in it meaningfully
const VENDOR = /(three(\.module)?\.min\.js|OrbitControls\.js|RoomEnvironment\.js|qrcode\.js|\.woff2|\.png|\.jar)$/;

const SECRET_PATTERNS = [
  ['Google API key', /AIza[0-9A-Za-z_-]{30,}/],
  ['OpenAI or Anthropic key', /\bsk-(ant-)?[A-Za-z0-9_-]{20,}/],
  ['GitHub token', /\b(ghp|gho|ghu|ghs)_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,}/],
  ['Slack token', /\bxox[baprs]-[A-Za-z0-9-]{10,}/],
  ['AWS key', /\bAKIA[0-9A-Z]{16}\b/],
  ['Private key block', /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
];
const KEY_FILES = /\.(jks|keystore|p12|pfx|pem|key)$/i;
const EMAIL = /[A-Za-z0-9._%+-]+@(gmail|yahoo|outlook|hotmail|rediffmail)\.com/i;
const PHONE = /(?<![\d.])(\+91[ -]?)?[6-9]\d{9}(?![\d.])/;

let words = (process.env.PRIVACY_WORDS || '').split(',');
if (fs.existsSync('.privacy-words')) words = words.concat(fs.readFileSync('.privacy-words', 'utf8').split(/[\n,]/));
words = words.map(w => w.trim().toLowerCase()).filter(w => w.length >= 3);
const esc = w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const wordRes = words.map(w => new RegExp('\\b' + esc(w).replace(/\s+/g, '\\s+') + '\\b', 'i'));   // whole words only

const problems = [];
for (const f of files) {
  if (KEY_FILES.test(f)) problems.push(`${f}: signing key or certificate file must not be in the repo`);
  if (VENDOR.test(f) || BIG_DATA.test(f)) continue;
  let text; try { text = fs.readFileSync(f, 'utf8'); } catch { continue; }
  if (text.includes('\u0000')) continue;                          // binary
  for (const [name, re] of SECRET_PATTERNS) if (re.test(text)) problems.push(`${f}: looks like a ${name}`);
  if (EMAIL.test(text)) problems.push(`${f}: personal email address (${text.match(EMAIL)[0]})`);
  if (!/\.min\.(js|css)$|tw\.css$/.test(f) && PHONE.test(text)) problems.push(`${f}: looks like a phone number (${text.match(PHONE)[0]})`);
  for (const re of wordRes) if (re.test(text)) problems.push(`${f}: contains a private word (${re.source.slice(2, 4)}…)`);
}
console.log(`Privacy scan: ${files.length} tracked files, ${words.length} private words checked${words.length ? '' : ' (none given: set PRIVACY_WORDS to check names and places)'}.`);
if (problems.length) { console.log(problems.map(p => '  ✗ ' + p).join('\n')); process.exit(1); }
console.log('  ✓ no secrets, no key files, no personal emails or phone numbers, no private words');
