# Coursera submission checklist
This maps to the six module overview pages reviewed. Follow the actual peer-assessment prompts if they require different files, formats or screenshots.

## A. Links
- [x] Public GitHub repository containing source and docs on the same final branch.
- [x] User stories Markdown link.
- [ ] Shared Figma file or design evidence allowed by the rubric.
- [ ] URLs to source files required by the form. Use `docs/submission-links.md` as the mapping.
- [ ] Marketplace listing draft, if requested.

## B. Actual runtime evidence
Actual web screenshots are available in [the evidence folder](../evidence/Habitt_Web_2026-12-17T21-09-53-878Z/screenshots/). The [test report](../evidence/Habitt_Web_2026-12-17T21-09-53-878Z/test-report.md) records the execution results. The original Figma exports are design references, not runtime evidence.

| Screenshot | Evidence |
|---|---|
| Login | 01-login.png |
| Registration | 02-signup.png |
| Registration validation | 03-registration-validation.png |
| Home and progress | 04-home.png, 09-home-progress.png |
| Habit validation and add habit | 05-habit-validation.png, 06-add-habit.png |
| Habit details and completion | 07-habit-detail.png, 08-completed.png |
| Favorites | 10-favorites.png |
| Persistence after reload | 11-before-reload.png, 12-after-reload.png |
| Settings menu and profile | 13-settings-menu.png, 14-profile.png |
| API quote, refresh, error and recovery | 15-live-api-quote.png through 18-api-recovered.png |
| Light settings | 19-light-settings.png |
| Dark settings | 20-dark-settings.png (original capture review-QA14.png; persistence assertion needs review) |
| Reminder configuration and test scheduling | 21-reminder-settings.png (Android / Expo Go) |
| Actual OS-delivered notification | 22-native-notification.png (Android / Expo Go) |

The two Android screenshots supplement the original 20 web screenshots. The five-second test notification was delivered successfully; repeat daily scheduling, habit-specific delivery and cancellation are not independently verified. On Mac or Windows, web preview can be used for most screens if permitted by the grader. Use a compatible native app/development build and real device for notifications. Restart rather than simply navigating away when proving persistence. Ensure no passwords, tokens, or confidential information are visible.

## C. Submit
- [x] Run local tests, type check and web export successfully.
- [ ] Run and review the manual tests applicable to your rubric.
- [ ] Open every submitted link in a private/incognito browser window.
- [ ] Open Coursera's Final Project Submission and Evaluation page and follow its exact grading rubric.
- [ ] Submit required files/links and then complete peer reviews.

### Optional automated web screenshot capture
After the app successfully runs with `npm run web`, open another terminal in the project folder:
```sh
npm install --no-save playwright
npx playwright install chromium
node scripts/capture-web-evidence.mjs
```
Use `HABITT_URL=http://localhost:8082 node scripts/capture-web-evidence.mjs` if Expo chose a different port. The helper uses a fresh browser, registers a throwaway test account, exercises selected UI actions and captures genuine screenshots into `evidence/web`. Review the output; if a selector or network request fails, complete the remaining manual captures. It does not capture OS notifications or claim that browser notification UI is native evidence. The recorded web evidence was produced using a browser test runner; it includes incomplete cases. Review the recorded results and capture additional genuine evidence if required by the grading rubric.
