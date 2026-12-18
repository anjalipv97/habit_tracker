# Verification report

## Automated validation

The published master branch was validated on 18 December 2026. [GitHub Actions run #2](https://github.com/anjalipv97/habit_tracker/actions/runs/50237416593), commit e6e622f, completed successfully and uploaded the habitt-web artifact.

| Check | Result |
|---|---|
| Node domain tests | 16 passed, 0 failed |
| TypeScript typecheck | Passed |
| Expo web export | Passed (dist/) |
| GitHub Actions | Passed |

The local web export reported a non-blocking noble/hashes import warning. The GitHub run also reported one warning.

## Executed web evidence

- [Actual screenshots (20)](../evidence/Habitt_Web_2026-12-17T21-09-53-878Z/screenshots/)
- [Detailed web test report](../evidence/Habitt_Web_2026-12-17T21-09-53-878Z/test-report.md)
- [Recorded unit-test output](../evidence/Habitt_Web_2026-12-17T21-09-53-878Z/unit-tests.txt)

The original automated browser run recorded 11 passed scenarios, 1 inconclusive assertion requiring review, 8 not run, and 5 native-device scenarios not tested during that browser run. The subsequent Android test below is separate from the original run. Dark mode is visible in the captured screenshot; the automated persistence check was inconclusive because the expected accessibility attribute was not returned. This does not establish that theme persistence failed; persistence requires a separate check. The browser report captured no runtime errors. The API failure test simulated an unsuccessful request.

## Native Android notification verification — 18 December 2026

On 18 December 2026, the five-second test notification was scheduled in Habitt and delivered by Android through Expo Go. The configuration screenshot shows enabled notifications, a reminder time of 09:31, and the test scheduling confirmation. Repeat daily delivery, individual habit alerts, rescheduling, and cancellation were not independently verified on-device.

- [Reminder configuration and five-second test scheduling](../evidence/Habitt_Web_2026-12-17T21-09-53-878Z/screenshots/21-reminder-settings.png)
- [Actual Android notification delivery via Expo Go](../evidence/Habitt_Web_2026-12-17T21-09-53-878Z/screenshots/22-native-notification.png)

Result: **PASS — five-second Android test notification delivery.** This is genuine device evidence and not a browser simulation.

## Limitations

The web evidence alone does not establish native reminder delivery. The separate Android screenshots confirm a single native test alert. Recurring daily notifications, individual habit alerts, cancellation, iOS delivery, incomplete browser cases, and actual store publication remain unverified. The Figma exports are design references, not application screenshots. This is an academic prototype, not a store-approved production release.
