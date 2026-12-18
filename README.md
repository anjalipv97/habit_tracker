# Habitt — Habit Tracker
**Mobile App Development Capstone Project — Anjali P V**  
React Native · Expo Router · TypeScript · AsyncStorage · Expo Notifications

Habitt helps people plan daily routines, track completion, save favorites and personal notes, and set local reminders. Users can personalize the interface with a light/dark theme and English/Malayalam navigation and settings. Daily Inspiration retrieves random quotes from the public DummyJSON service.

[Original Figma design](https://www.figma.com/design/LM4L5cNMFj863ZCbxq5yQz/Login?node-id=0-1) · [Original exported screens](design/original-figma/)

![Original Figma login design](design/original-figma/Login.png)

> The image above is from the original Figma export, not an executed-app screenshot. See the [actual application screenshots](evidence/Habitt_Web_2026-12-17T21-09-53-878Z/screenshots/) and [web test report](evidence/Habitt_Web_2026-12-17T21-09-53-878Z/test-report.md) for runtime evidence.

## Quick start (Mac / Windows / Linux)

Install Node.js 22 LTS and Git. Open a terminal in this directory:
```sh
npm install
npx expo install --fix
npm test
npm run typecheck
npm run web
```
Open the local URL printed by Expo. For native testing, start Expo with `npx expo start` and open the app on a compatible Expo Go or a development build. If the installed Expo Go is not compatible with SDK 54, use a development build or install the matching Expo client where supported. On macOS, Xcode and an iOS simulator can be used with a development build; Android Studio provides an Android emulator. **Test notifications on an actual device.** The project targets Expo SDK 54; `expo install --fix` aligns supported dependencies.

Create a new test account (minimum eight characters for the password). The account is local to the app installation/browser origin; it is not an online account. No API keys or backend are required. Use a unique test password (not your actual personal password).

## Core screens

| Module | Deliverable |
|---|---|
| 1 | [User stories](habit_tracker_user_stories.md), [original Figma wireframes](design/original-figma/), [design guide](design/README.md) |
| 2 | [Registration](src/app/signup.tsx), [login](src/app/login.tsx), [home](src/app/index.tsx), [habit form](src/app/habit-form.tsx), [details](src/app/detail.tsx), [favorites](src/app/favorites.tsx), [profile](src/app/profile.tsx), [protected routes](src/app/_layout.tsx) |
| 3 | [Local store](src/lib/store.tsx), [domain logic](src/lib/model.mjs), [API screen](src/app/api.tsx) |
| 4 | [Menu](src/app/settings-menu.tsx), [settings](src/app/settings.tsx), [theme components](src/components/ui.tsx) |
| 5 | [Notification screen](src/app/notifications.tsx), [native reminder scheduling](src/lib/notifications.native.ts), [marketplace draft](docs/marketplace-listing.md) |
| 6 | [Evidence checklist](docs/submission-checklist.md), [test plan](docs/test-plan.md), [verification report](docs/verification.md), [publishing guide](docs/publish.md) |

## Runtime evidence

- [20 actual web screenshots](evidence/Habitt_Web_2026-12-17T21-09-53-878Z/screenshots/)
- [Web test report](evidence/Habitt_Web_2026-12-17T21-09-53-878Z/test-report.md)
- [Verification summary](docs/verification.md)

The web report contains passed, not-run and review cases. Android test notification delivery was verified through Expo Go. See [reminder settings](evidence/Habitt_Web_2026-12-17T21-09-53-878Z/screenshots/21-reminder-settings.png) and [Android notification delivery](evidence/Habitt_Web_2026-12-17T21-09-53-878Z/screenshots/22-native-notification.png). Repeated daily delivery, individual habit alerts and cancellation remain unverified on-device.

## Project structure

```
src/app/              Expo Router screens
src/components/       Shared UI, theme, and habit components
src/lib/              Local store, credential verifier, translations, validation, notification adapters
assets/               Original app icon and favicon
design/               Original Figma reference screen exports
tests/                Dependency-free Node domain tests
docs/                 QA, submission, release and privacy information
.github/workflows/    GitHub build validation
```

## Features and implementation

- Local registration, credential verification, unique emails and protected routes. The local password verifier is salted PBKDF2; plaintext passwords are never saved. Sessions and per-account data persist in AsyncStorage.
- Create, edit and delete custom habits; save notes, set favorite status, and track completion separately by local calendar day.
- Light/dark theme, English/Malayalam interface controls, persisted settings and account-specific overview.
- Native local daily/habit reminders with notification permission handling, cancel/reschedule behavior and 5-second test alerts. The web preview intentionally does **not** falsely simulate native background delivery.
- Random inspirational quotes via DummyJSON with timeout, loading, error and refresh controls.
- Local data deletion and privacy screen.

The supplied default habits and user-entered habit names/notes are content; they are not automatically translated. The application controls are translated.

## Verify and release

```sh
npm test
npm run typecheck
npm run build:web
```

A successful web export writes `dist/`, which can be deployed to a static host with SPA fallback routing. The [successful GitHub Actions validation](https://github.com/anjalipv97/habit_tracker/actions/runs/50237416593) completed on the master branch (commit e6e622f), including dependency validation, unit tests, TypeScript checking, and web export. The workflow uploaded the habitt-web artifact. For Android/iOS preview and store packaging, follow [publishing guide](docs/publish.md).

## Important limitations

This is an academic local-first prototype, not a cloud-authenticated production service. Local AsyncStorage is unencrypted, sessions are trusted on this device, and physical/browser access to data is not protected by a remote backend. No cross-device sync, password recovery, or migration from the earlier project's legacy data format is provided. The public quotes endpoint requires internet access and is third-party. Background notification delivery depends on device permissions and operating system scheduling; verify it on the actual target device.

This source uses the supplied original Figma designs as its visual reference. The code is published in the master branch of the existing GitHub repository. All 16 domain tests, TypeScript validation and the web export passed. A native Android five-second test notification was delivered successfully via Expo Go; further native reminder scenarios and iOS notification delivery remain unverified. This is not a production release. Publishing to app stores additionally requires developer accounts, signing, privacy disclosures, platform review and current SDK compliance.
