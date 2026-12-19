# Review checklist (समीक्षा सूची)

**Stage:** 5 Review. Use it on every change before stage 6. Mark each line ✓, ✗ (must fix) or n/a, with a short note.

## Scope and gates
- [ ] The change matches an approved spec in docs/specs/ (stage 1–2 approved by Paras).
- [ ] No new dependency was added without Paras's OK.
- [ ] Changes are small and one unit at a time.

## Tests
- [ ] Unit tests were written before the code change and pass (`npm run test:unit`).
- [ ] Line coverage of the hub's own modules is 80% or more.
- [ ] Browser checks pass on phone (375 px) and desktop (1280 px), including offline (`npm test`).
- [ ] `node scripts/build.mjs` leaves www/sw.js unchanged after commit.

## Learner experience
- [ ] No sideways scrolling at 375 px; tap targets at least 30 px.
- [ ] English with the Hindi term in brackets beside it on every new or changed screen.
- [ ] Every app page has a 🏠 link back to the hub.
- [ ] Reduced motion respected for new animation; keyboard focus visible.

## Offline and performance
- [ ] Nothing loads from other sites (except link cards and the Jeevant Paath online fallback).
- [ ] New files over 2 MB are justified; install download stays about 8 MB.

## Privacy and credit
- [ ] No school name, place, email or personal detail anywhere public: `node scripts/privacy-scan.mjs` passes (private words come from the PRIVACY_WORDS secret or a local `.privacy-words` file, never from the repo).
- [ ] No secrets or signing keys in the repo (same scan).
- [ ] No trackers, sign-in or data sent off the phone.
- [ ] Credit line "© PP Creations - Paras Pranav - PGT Comm." or the app's agreed credit is present.
- [ ] Licences of bundled files are recorded in the README.

## Android
- [ ] APK builds in CI; version number goes up; same signing key.
- [ ] Back button goes back inside the app.

## Release
- [ ] README and CHANGELOG updated (stage 6).
- [ ] Version tag, change summary and open risks written (stage 7), and Paras said yes to go live.
