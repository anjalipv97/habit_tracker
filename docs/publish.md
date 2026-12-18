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
The earlier repository has separate main/master branches. The script creates an additional branch from the current default branch without deleting or force-pushing anything. It copies this directory to the clone, preserving unrelated existing documentation.

On your Mac, sign in to GitHub via normal Git credentials or the GitHub CLI (`gh auth login` if installed), then run:
```sh
bash publish-to-github.sh
```
The script shows the staged changes and requests confirmation before pushing. It refuses to overwrite an already existing capstone-final branch. When the push succeeds, use the supplied branch links. Open a pull request to merge the validated branch into your default branch if you want the public repository link to show both the documentation and new source. Keep original work/history and disclose assistance consistent with your course's academic integrity policy.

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
Follow design/README.md to generate a real editable Figma file. Complete evidence captures, paste validated links into the final peer assessment, and complete the peer reviews. See docs/submission-checklist.md.
