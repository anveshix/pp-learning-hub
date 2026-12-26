# PP Learning Hub (सीखने का घर)

Bilingual (English with Hindi beside it) learning apps and games for Class 3 to 12, packed as **one installable web app (PWA)** and an **Android APK**. Everything works offline (बिना इंटरनेट) once installed.

| App | For | What it does |
|---|---|---|
| **Jeevant Paath (जीवंत पाठ)** | Class XI–XII | 13 published living lessons with a 3D or 2D scene, bilingual notes, quiz and a QR code per lesson. Writing new lessons with the agents stays in the claude.ai studio |
| **Vigyan Atlas (विज्ञान एटलस)** | Class X Science | Every chapter as a 3D model to drag and take apart, plus a teacher dashboard |
| **Marrow Body Atlas (शरीर रचना एटलस)** | Class 6–12 Biology | 3D human body by systems, cut-open organs, guided tours (about 10 MB model, cached after first use) |
| **Edu-XR Commerce Lab (वाणिज्य 3D लैब)** | Class XI–XII Commerce | 3D Business Studies and Accountancy lessons, a Problem Lab and a teacher Studio |
| **Jugaad Lab (जुगाड़ लैब)** | Class 3–12 | Mix the five Panch Tattva (पंचतत्व) into 101 discoveries, with missions, a daily challenge, hints and your own inventions |
| **Clock Buddy (घड़ी दोस्त)** | Class 3–5 | Read and set the clock in English and Hindi (सवा, साढ़े, पौने), three levels, plus a live clock |
| **Chai Stall Correlation (सहसंबंध)** | Class XI Economics | A year at a chai stall builds a scatter diagram and Karl Pearson's r, with a quiz |
| **Pahad aur Panchhi (पहाड़ और पंछी)** | Everyone | A calm WebGL2 scene: mountains turn into a flock of birds |
| Infinite Horizons, Virtual Physics Lab, Economics Simulator (links) | Class IX–XII | Open the separate live apps online |

## Install

**On the web:** open the hub link in Chrome on Android and tap **Install app (ऐप इंस्टॉल करें)**, or ⋮ → **Add to Home screen**. On iPhone use Safari → Share → **Add to Home Screen**. Open it once with internet; after that it works offline.

**Android APK:** every push to `main` builds `PP-Learn.apk` in GitHub Actions.
1. Open **Actions → Test and build APK**, pick the newest green run.
2. Under **Artifacts**, download **PP-Learn-apk** and unzip it.
3. Copy `PP-Learn.apk` to the phone, tap it and allow "Install unknown apps (अनजान ऐप इंस्टॉल)" when asked.

The signing key is never stored in this repo. Add it once as the repository secret `PP_KEYSTORE_B64` (Settings → Secrets and variables → Actions). With it, every build is signed the same way and gets a higher version number, so a new APK installs over the old one and keeps the children's progress. Without it the build still works but uses a throwaway key.

## Deploy the website

`www/` is the whole site and needs no build step. Any one of these works:
- **GitHub Pages (chosen):** Settings → Pages → Source: **GitHub Actions**, then Actions → **Deploy web app** → Run workflow. The live site is https://anveshix.github.io/pp-learning-hub/ (a fork appears at `https://<your-user>.github.io/pp-learning-hub/`). On a free GitHub plan the repository must be public for Pages.
- **Netlify** (`netlify.toml`) or **Vercel** (`vercel.json`): import the repository; both publish `www/`.

## Develop

```
npm ci
node scripts/build.mjs      # refresh www/sw.js (offline file list + version) after any change in www/
node scripts/serve.mjs 8080 # http://localhost:8080/
npm run test:unit           # unit tests, fails below 80% coverage (lines, branches, functions)
npx playwright install chromium && node tests/smoke.mjs   # phone, desktop, play-through and offline checks
npm run scan                # secrets, key files and private details check
npx cap sync android        # copy www/ into the Android project
```

### Tests (जाँच)

- **Unit tests (इकाई जाँच):** `tests/unit/*.test.cjs`, run with Node's built-in test runner, no extra package. They cover the Clock Buddy time words (`www/apps/clock-buddy/time-words.js`), the Jugaad Lab mixing rules (`www/apps/jugaad-lab/mix.js`), the offline file list (`scripts/lib/precache.mjs`) and the offline cache rules (`www/assets/sw-core.js`). Coverage at 1.0.0: 98% lines, 89% branches, 98% functions.
- **Browser checks (ब्राउज़र जाँच):** `tests/smoke.mjs` opens every page at 375 px and 1280 px and checks credit, 🏠 link, sideways scroll, tap targets, a Jugaad play-through, Clock Buddy, Jeevant Paath and offline start.
- Review every change against [docs/review.md](docs/review.md) before release. Changes are listed in [CHANGELOG.md](CHANGELOG.md).

Add an app: put it in `www/apps/<name>/index.html`, link `../../fonts/fonts.css`, `../../manifest.webmanifest` and `../../assets/pwa.js`, add a 🏠 link to `../../`, add a card in `www/index.html`, add the path to `PAGES` in `tests/smoke.mjs`, then run `node scripts/build.mjs`.

## Licences and privacy

This repository is under a proprietary licence: all rights reserved by Paras Pranav (PP Developers). See [LICENSE](LICENSE).

Third-party parts and their licences are listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). Before anything is pushed, `node scripts/privacy-scan.mjs` checks every tracked file for secrets, key files, personal emails, phone numbers and private words (set the `PRIVACY_WORDS` secret to include names and places); CI runs the same check.

`scripts/body-atlas-css.mjs` rebuilds the Body Atlas styles (Tailwind, compiled once so the page works offline).

*© PP Creations - Paras Pranav - PGT Comm.*
