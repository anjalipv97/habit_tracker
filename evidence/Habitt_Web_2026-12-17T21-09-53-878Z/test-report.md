# Habitt web verification

Executed: 2026-12-17T21:10:24.067Z
Target: http://localhost:8081
Viewport: 393 Ã— 852 CSS pixels, 1Ã— device scale
Browser: Isolated Playwright Chromium context
Unit-test exit status: 0

| Test | Description                                     | Result        | Notes                                                       |
| ---- | ----------------------------------------------- | ------------- | ----------------------------------------------------------- |
| QA01 | Protected screens                               | PASS          |                                                             |
| QA02 | Registration                                    | PASS          |                                                             |
| QA03 | Registration validation                         | PASS          |                                                             |
| QA04 | Invalid login                                   | NOT RUN       | Previous step blocked execution.                            |
| QA05 | Valid login                                     | NOT RUN       | Previous step blocked execution.                            |
| QA06 | Duplicate email                                 | NOT RUN       | Previous step blocked execution.                            |
| QA07 | Create habit                                    | PASS          |                                                             |
| QA08 | Invalid habit                                   | PASS          |                                                             |
| QA09 | Edit habit and notes                            | PASS          |                                                             |
| QA10 | Completion, progress and favorites              | PASS          |                                                             |
| QA11 | Persistence after reload                        | PASS          |                                                             |
| QA12 | Separate accounts                               | NOT RUN       | Previous step blocked execution.                            |
| QA13 | Delete habit                                    | NOT RUN       | Previous step blocked execution.                            |
| QA14 | Dark theme persistence                          | FAIL / REVIEW | Expected aria-checked=true; received null                   |
| QA15 | Language change                                 | NOT RUN       | Previous step blocked execution.                            |
| QA16 | Menu, profile and logout                        | PASS          |                                                             |
| QA17 | Live quote and refresh                          | PASS          |                                                             |
| QA18 | API error and retry (simulated request failure) | PASS          |                                                             |
| QA24 | Web reminder limitation                         | NOT RUN       | Previous step blocked execution.                            |
| QA25 | Delete local account                            | NOT RUN       | Previous step blocked execution.                            |
| QA19 | Native Android notification test                | PENDING       | Requires real native device; web cannot establish delivery. |
| QA20 | Native Android notification test                | PENDING       | Requires real native device; web cannot establish delivery. |
| QA21 | Native Android notification test                | PENDING       | Requires real native device; web cannot establish delivery. |
| QA22 | Native Android notification test                | PENDING       | Requires real native device; web cannot establish delivery. |
| QA23 | Native Android notification test                | PENDING       | Requires real native device; web cannot establish delivery. |

## Screenshots

- screenshots/01-login.png
- screenshots/02-signup.png
- screenshots/03-registration-validation.png
- screenshots/04-home.png
- screenshots/05-habit-validation.png
- screenshots/06-add-habit.png
- screenshots/07-habit-detail.png
- screenshots/08-completed.png
- screenshots/09-home-progress.png
- screenshots/10-favorites.png
- screenshots/11-before-reload.png
- screenshots/12-after-reload.png
- screenshots/13-settings-menu.png
- screenshots/14-profile.png
- screenshots/15-live-api-quote.png
- screenshots/16-refreshed-quote.png
- screenshots/17-api-error.png
- screenshots/18-api-recovered.png
- screenshots/19-light-settings.png
- screenshots/20-dark-settings.png

This report records the original web verification run. Subsequent native Android notification testing is documented in the project verification report.

## Browser runtime errors

None captured.

## Runner stopped

Expected aria-checked=true; received null
