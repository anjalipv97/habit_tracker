# Coursera submission checklist
This maps to the six module overview pages reviewed. Follow the actual peer-assessment prompts if they require different files, formats or screenshots.

## A. Links
- [ ] Public GitHub repository containing source and docs on the same final branch.
- [ ] User stories Markdown link.
- [ ] Shared Figma file or design evidence allowed by the rubric.
- [ ] URLs to source files required by the form. Use `docs/submission-links.md` as the mapping.
- [ ] Marketplace listing draft, if requested.

## B. Actual runtime evidence
Create a folder called `evidence` and capture the screenshots while running the application. Do not submit the wireframe PNG as runtime evidence. Use a non-sensitive test account (e.g. anjali@example.com with a made-up password; do not expose the password).

| Filename suggestion | Screenshot |
|---|---|
| 01-login.png | Login screen |
| 02-signup.png | Separate registration form |
| 03-home.png | Home and progress |
| 04-add-habit.png | Form with a custom habit |
| 05-habit-detail.png | Habit details and saved note |
| 06-completed.png | Updated completion status |
| 07-favorites.png | Favorite habit displayed |
| 08-persistence-before.png | Saved habit, note or completion before exit |
| 09-persistence-after.png | Same saved data following restart |
| 10-api-quote.png | Successful live quote with author |
| 11-settings-menu.png | Settings menu |
| 12-light-theme.png | Light theme |
| 13-dark-theme.png | Dark theme |
| 14-reminder-settings.png | Saved reminder preferences |
| 15-native-notification.png | Actual OS-delivered test or daily notification |
| 16-profile.png | Local account profile (optional support evidence) |

On Mac, web preview can be used for most screens if permitted by the grader. Use a compatible native app/development build and real device for notifications. Restart rather than simply navigating away when proving persistence. Ensure no passwords, tokens, or confidential information are visible.

## C. Submit
- [ ] Run local tests, type check and web export successfully.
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
Use `HABITT_URL=http://localhost:8082 node scripts/capture-web-evidence.mjs` if Expo chose a different port. The helper uses a fresh browser, registers a throwaway test account, exercises selected UI actions and captures genuine screenshots into `evidence/web`. Review the output; if a selector or network request fails, complete the remaining manual captures. It does not capture OS notifications or claim that browser notification UI is native evidence. This helper was syntax-checked, not executed in this environment.
