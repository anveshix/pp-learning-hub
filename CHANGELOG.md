# Changelog (बदलाव सूची)

**Stage:** 6 Document. Format: newest first.

## 1.0.0 (20 Dec 2026)

First public release (पहला सार्वजनिक संस्करण): tagged v1.0.0 and published on GitHub Pages. Same content as 1.0.0-rc1 below.

## 1.0.0-rc1 (19 Dec 2026)

### Added (जोड़ा)
- One home page (हब) for 8 apps in three groups: 3D apps, play and learn, and online labs.
- Works offline (ऑफ़लाइन) as an installable web app: about 8 MB saved at install, the body model saved on first open.
- Android app "PP Learn" built by GitHub Actions, signed with one key kept as a GitHub secret.
- Clock Buddy as a web page with Clock, Read and Set tabs, time in English and Hindi.
- Unit tests with an 80% coverage gate, browser checks on phone and desktop, and a privacy scan in CI.

### Changed (बदला)
- All fonts, three.js and Body Atlas styles now come from the app itself, not from other sites.
- Jeevant Paath: 3D view fits portrait phones, labels stay on screen, works off claude.ai.
- Jugaad Lab: Hindi subtitle shows on phones, new reset and share buttons.
- Vigyan Atlas, Body Atlas and Edu-XR: bigger buttons on phones, Edu-XR Studio header fits phones.
- Every app has a 🏠 link to the hub and the credit line.

### Fixed before going public (सार्वजनिक होने से पहले सुधार)
- Removed the old signing key and personal details from the code and its history.
- Added licences for fonts, three.js and the body models.

### Open risks (बाकी जोखिम)
See docs/specs/pp-learning-hub.md section 2.7: R8 duplicate lessons, R9 10 MB body model, R10 no phone test yet, R11 copies drifting from claude.ai originals.
