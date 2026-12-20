# Spec: PP Learning Hub (सीखने का घर)

**Stage:** 1 Requirements and 2 Design. **Status:** approved by Paras on 19 Dec 2026 with one change: fix the risks of going public before the next stage (done, see 2.7). Dependencies in 2.6 approved as listed.
**Version:** 1.0.0 (tagged 20 Dec 2026). **Date:** 19 Dec 2026.

> Honest note: a working draft of the hub was built on 19 Dec 2026, before this lifecycle was set. It is held on this machine and in the project folder (pp-learning-hub.zip). It has not been pushed or released. From here on no new code is written until this spec is approved, and every later change follows stages 3 to 7.

---

## Part 1. Requirements (आवश्यकताएँ)

### 1.1 Goal (लक्ष्य)
One installable web app that puts Paras's best learner-facing artifacts in one place, works on a ₹8,000 Android phone with patchy or no internet, and can be hosted on GitHub Pages and installed as an Android APK.

### 1.2 Users (उपयोगकर्ता)
- **Students, Class 3 to 12:** open an app, learn, play, take a quiz. Often on a shared school phone or a parent's phone.
- **Teachers:** project an app in class, print Jeevant Paath QR plates, read Vigyan Atlas class reports, build Edu-XR lessons in the Studio.
- **Paras (owner):** adds or updates apps, publishes on his word.

### 1.3 Scope: apps in version 1 (दायरा)
| # | App | Source | Class | Why it is in |
|---|---|---|---|---|
| 1 | Jeevant Paath (जीवंत पाठ) | claude.ai artifact (public) | XI–XII | Owner's priority; 13 published QR lessons |
| 2 | Vigyan Atlas (विज्ञान एटलस) | claude.ai artifact | X | 3D, whole Class X Science |
| 3 | Marrow Body Atlas (शरीर रचना एटलस) | claude.ai artifact | 6–12 | 3D anatomy |
| 4 | Edu-XR Commerce Lab (वाणिज्य 3D लैब) + Problem Lab + Studio | claude.ai artifact | XI–XII | 3D Commerce, owner's own subjects |
| 5 | Jugaad Lab (जुगाड़ लैब) | claude.ai artifact | 3–12 | Discovery game, 101 ideas |
| 6 | Clock Buddy (घड़ी दोस्त) | Android widget, rebuilt for the web | 3–5 | Reading time in English and Hindi |
| 7 | Chai Stall Correlation (सहसंबंध) | claude.ai artifact | XI | Statistics for Economics |
| 8 | Pahad aur Panchhi (पहाड़ और पंछी) | claude.ai artifact | All | Calm break |
| 9–11 | Links only: Infinite Horizons, Virtual Physics Lab, CBSE Economics Simulator | Own GitHub repos, already live | IX–XII | Avoid copies of apps that already have a home |

**Not in version 1:** EduText 3D (needs a server for its upload and teacher pages; overlaps Edu-XR), Living Chess 3D, Duniya Builder, Future Fuel (private magazine), the PP Future Skill books, EduVerse (own repo; its failing check is a separate task), documents and plans (Claude Docs).

### 1.4 Functional requirements (कार्यात्मक आवश्यकताएँ)
- **F1 Hub page:** one card per app with English name, Hindi name in brackets or beside it, class, one-line purpose, and Open. Grouped as "Jeevant Paath and 3D", "Games and practice", "More apps online".
- **F2 Install:** Install button where the browser offers it; written steps for Android Chrome, iPhone Safari and computer.
- **F3 Offline:** after one visit with internet, every app in 1.3 rows 1 to 8 opens with no network. Files over 2 MB (the Body Atlas model) are kept after their first use, not at install.
- **F4 Home link:** every app page has a 🏠 link back to the hub (Edu-XR Problem Lab and Studio link to Edu-XR).
- **F5 Jeevant Paath on any host:** shows the published library; each lesson's QR code points to the address the hub is hosted at; 3D scenes work offline with a 2D fallback; writing new lessons stays in the claude.ai studio, and the page says so.
- **F6 Android APK:** GitHub Actions builds a debug APK on each push to main. Every build uses the same signing key and a higher version number, so updates install over the old app and keep progress.
- **F7 Deploy:** a GitHub Pages workflow that runs only when started by hand. Nothing goes live without Paras's yes.

### 1.5 Quality requirements (गुणवत्ता)
- **Q1 Phone first:** no sideways scrolling at 375 px; tap targets at least 30 px.
- **Q2 Bilingual:** English with the Hindi term in brackets beside it, on every screen.
- **Q3 Credit:** "© PP Creations - Paras Pranav - PGT Comm." in small italic in the footer, or the app's own agreed credit ("Developer © PP Creations by Paras Pranav" for Vigyan Atlas and Edu-XR).
- **Q4 Privacy:** no school name, place or personal detail on any public page; no trackers, no sign-in, no data leaves the phone. Progress stays in the phone's own storage.
- **Q5 No outside calls:** pages load nothing from other sites, except the three "online" link cards and the Jeevant Paath 3D fallback copy when the local one is missing.
- **Q6 Accessibility:** keyboard focus visible, labels on controls, reduced-motion respected where the app animates.
- **Q7 Speed:** hub first paint under 2 s on a mid-range phone on 4G; install download about 8 MB.

### 1.6 Acceptance criteria (स्वीकृति मानदंड)
- A1 All browser checks pass on phone (375 px) and desktop (1280 px): no errors, no outside requests, fits width, credit present, home link present, tap targets.
- A2 Play-throughs pass: Jugaad Lab mix, invent, hint, reset; Clock Buddy read and set; Chai story switch; Jeevant Paath lesson opens with local 3D.
- A3 Every page opens with the network switched off.
- A4 Unit tests pass with line coverage of 80% or more on the hub's own code (Part 2.5).
- A5 The APK builds in GitHub Actions and installs on one real Android phone (Paras checks).
- A6 Self-review against docs/review.md has no open "must fix" item.

---

## Part 2. Design (रूपरेखा)

### 2.1 Files (फ़ाइलें)
```
www/                      the whole website (GitHub Pages publishes this folder)
  index.html              hub page: app list (APPS array), install button, online/offline status
  manifest.webmanifest    app name, icons, shortcuts
  sw.js                   service worker, generated by scripts/build.mjs (never edited by hand)
  assets/hub.css          hub styles
  assets/pwa.js           shared: registers sw.js from any page; skipped inside the Android app
  fonts/                  self-hosted woff2 files + fonts.css
  icons/                  192, 512, maskable, apple-touch
  apps/<app>/             one folder per app, unchanged apart from the fixes in 2.4
scripts/
  build.mjs               lists every file in www/, writes sw.js with a version hash
  sw-template.js          the service worker source
  fonts.mjs               copies the needed fonts from Fontsource into www/fonts
  icons.mjs               renders assets/icon.svg into the PNG icons
  body-atlas-css.mjs      compiles the Body Atlas styles once (replaces the online Tailwind script)
  serve.mjs               small local web server for testing
tests/smoke.mjs           browser checks (A1–A3)
android/                  Capacitor Android project (debug.keystore, build.gradle)
.github/workflows/ci.yml  tests, then debug APK as a download
.github/workflows/deploy-pages.yml   GitHub Pages, started by hand only
docs/specs/, docs/review.md, README.md, CHANGELOG.md
```

### 2.2 Interfaces (इंटरफ़ेस)
- **App contract:** an app is a folder `www/apps/<name>/` with `index.html` that links `../../fonts/fonts.css` (if it uses those fonts), loads `../../assets/pwa.js` just before its last `</body>`, and has a 🏠 link to `../../`. It may not load files from other sites.
- **Hub card:** `{ href, ic, cc, en, hi, who, p, ext? }` in the `APPS` array; `{ sec }` starts a group.
- **Service worker:** precaches every file ≤ 2 MB listed by build.mjs; serves same-site requests cache-first; stores bigger files after first fetch; deletes old caches on update and tells open pages "updated".
- **Jeevant Paath base address:** on an https host that is not claude.ai, QR links use `location.href` without the `#`; elsewhere they fall back to the public claude.ai page.

### 2.3 Data changes (डेटा)
No server and no database. Each app keeps its own progress in the browser's local storage under its own key (for example `jugaadlab.v1`, `clockbuddy.v1`, `jp_lang`, `jp_base`). Nothing is renamed, so progress made in an app before this change is not lost when the same address is used. Browser caches are named `pp-hub-<version>`.

### 2.4 Changes made to each artifact in the draft
- Jugaad Lab: local fonts; Hindi title shown on phones; class names no longer break; kadhai scrolls into view on phones; "Invent it" crash fixed; share uses the phone's share sheet; New player reset; Hindi spans tagged for screen readers.
- Clock Buddy: rebuilt for the web from the widget, with Read and Set practice in three levels.
- Chai Stall, Pahad aur Panchhi: local fonts, home link.
- Jeevant Paath: library first off claude.ai; QR base address; local three.js r128 inlined into its 3D frames; portrait camera; labels kept inside the screen; local fonts.
- Vigyan Atlas: home link; bigger footer buttons.
- Body Atlas: local three.js r128, OrbitControls and compiled styles; bigger switches and chips.
- Edu-XR: local fonts; Studio crash fix and phone header; Studio export strips hub-only lines; bigger language buttons.

### 2.5 Tests (परीक्षण)
- **Unit tests:** Node's own test runner (`node --test`) and its own coverage report (`--experimental-test-coverage`), so no new tool is needed. To make the hub's code testable, these small pure functions move into modules that both the pages and the tests import:
  - `scripts/lib/precache.mjs`: file list, 2 MB rule, folder addresses, version hash.
  - `www/assets/sw-logic.js`: which requests the service worker answers and how.
  - `www/apps/clock-buddy/time-words.js`: English and Hindi time words (सवा, साढ़े, पौने, डेढ़, ढाई), wrong-answer choices, drag-to-time maths.
  - `www/apps/jugaad-lab/mix.js`: recipe lookup, hint path, daily challenge pick.
  - Coverage gate: 80% of lines on these modules, enforced in CI.
- **Browser checks:** tests/smoke.mjs as today (A1–A3).
- Tests are written before each further change (stage 4 rule).

### 2.6 Dependencies that need Paras's OK (निर्भरताएँ)
None of these is in a public repo yet. Each one is used now in the draft; say which to keep.
| Dependency | Why | Licence | Without it |
|---|---|---|---|
| @capacitor/core, /android, /app, /cli (v7) | Builds the Android APK; App plugin makes the phone's Back button go back | MIT | No APK (web install only) |
| playwright (dev only) | Runs the browser checks in tests/smoke.mjs | Apache-2.0 | No phone/desktop/offline checks |
| tailwindcss v3 (dev only) | Compiles Body Atlas styles once so it works offline | MIT | Body Atlas needs internet for its styles |
| @fontsource fonts: Hind, Kalam, Mukta, Cormorant Garamond, Tiro Devanagari Hindi, Yatra One, Noto Sans, Noto Sans Devanagari, Sora (dev only, files copied into www/fonts) | Offline fonts | SIL OFL | Phones fall back to system fonts offline |
| three.js r128 copies (Jeevant Paath, Body Atlas) and the copy already inside Edu-XR and Vigyan Atlas | 3D offline | MIT | 3D needs internet |
| GitHub Actions: checkout, setup-node, setup-java, upload-artifact, configure-pages, upload-pages-artifact, deploy-pages | CI, APK and Pages | MIT | Build by hand on a computer |
| @capacitor/assets (run once with npx, not kept) | Made the Android icons | MIT | Icons stay as they are |

### 2.7 Risks of going public, and what was done (जोखिम और समाधान)
| # | Risk | Status | What was done |
|---|---|---|---|
| R1 | Secrets in the code | Fixed | `scripts/privacy-scan.mjs` scans every tracked file for API keys, tokens and private keys; none found. CI runs it on every push |
| R2 | Signing key in a public repo | Fixed | `debug.keystore` removed from the files and from git history (history restarted before the first push). The key now comes from the `PP_KEYSTORE_B64` repository secret; without it CI uses a throwaway key |
| R3 | School name, place or personal details | Fixed | Scan for private words (kept outside the repo), personal emails and phone numbers: none in any app, data file, QR target or doc. The review checklist no longer names the town. Commits use the GitHub no-reply address |
| R4 | Body Atlas model licence (share-alike) | Fixed for free use | Credit kept inside the app; `LICENSE-MODELS.md` states CC BY-SA 4.0 for the derived data and that non-commercial or unclear parts are left out. Remaining: selling the hub would need a fresh licence check |
| R5 | Bundled code and fonts without licences | Fixed | `THIRD_PARTY_NOTICES.md`; MIT texts beside each three.js copy; full OFL text for each font in `www/fonts/licenses/` |
| R6 | Trackers or calls to other sites | Fixed | No analytics or trackers anywhere. Pages load nothing from other sites (browser checks). Jeevant Paath and Edu-XR exports no longer call Google Fonts. Only remaining outside call: Jeevant Paath's online three.js fallback, used only if the local copy fails |
| R7 | The source becomes readable by anyone | Accepted | Needed for free GitHub Pages; all rights reserved notice added |
| R8 | Lessons are AI-written; 3 of 13 Jeevant Paath lessons are near-duplicates | Remaining | The app already says lessons are AI-written; which duplicates to hide is Paras's call |
| R9 | 10 MB Body Atlas model costs mobile data | Remaining | Downloaded only when Body Atlas is opened; the hub card says to open it on Wi-Fi |
| R10 | Not tried on a real phone; linked online apps not opened from here | Remaining | Paras checks after the first APK build |
| R11 | Hub copies can drift from their claude.ai originals | Remaining | claude.ai stays the authoring place; the hub copy is refreshed on request |

### 2.8 Open questions for Paras (प्रश्न)
1. Which of the 3 near-duplicate "Levels of Management" lessons to show (R8).
2. Keep Pahad aur Panchhi (a calm scene, not a lesson) in version 1?
