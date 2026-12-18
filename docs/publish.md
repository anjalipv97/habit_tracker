# Publish and submit Habitt

## 1. Validate first
From the extracted Habitt folder run:
```sh
npm install
npx expo install --fix
npm test
npm run typecheck
npm run build:web
```
Run `npx expo start` and capture the genuine screenshots described in the submission checklist. Use a native device for actual notifications. Do not report a successful build/test unless you have executed it.

## 2. Push safely to the existing repository
The completed app is already published in the existing repository on the master branch. Preserve the original main branch and do not force-push or delete its history.

For subsequent changes, open the existing repository in a terminal, confirm that the correct branch is checked out, review the changes, then commit and push:

```sh
git branch --show-current
git status
git add -A
git commit -m "Update Habitt project"
git push origin master
```

Use the master branch submission links. The legacy publication script is not needed for routine updates to this repository. Retain the original project history and disclose assistance consistent with your course's academic integrity policy.

## 3. Web release (optional)
After a successful `npm run build:web`, deploy `dist/` to any HTTPS static hosting provider supporting SPA fallback (all app routes should resolve to index.html). Web supports local registration, habits, notes, completion, themes and quotes; it does not implement native background reminders. Test refresh on a detail/settings route and use the same origin for persisted data.

## 4. Android/iOS preview and store release (optional unless requested)
Confirm the proposed bundle/package IDs in app.json are available and belong to you. With a legitimate Expo account, install/use EAS CLI:
```sh
npx eas-cli@latest login
npx eas-cli@latest build:configure
npx eas-cli@latest build --platform android --profile preview
```
Review the generated project configuration before accepting changes. Install the resulting APK on a test device and run QA checks. For an iOS build, use your own Apple developer credentials and provisioned target; configure signing through EAS.

For official marketplace publication, verify current Expo/RN and target SDK requirements, developer registration, signing, store assets, privacy policy, content rating and platform review. Upgrade from SDK 54 if the store requires a newer SDK. Use the marketplace draft as a starting point, not as proof of a submitted listing. Never share account tokens or signing files through GitHub.

## 5. Figma and Coursera
Use the original shared Figma design and exported reference screens. Complete any additional evidence required by the actual assessment, paste the master branch links into the final peer assessment, and complete the required peer reviews. See docs/submission-checklist.md.
