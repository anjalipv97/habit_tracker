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

The recorded browser run contains 11 passed scenarios, 1 review/failure, 8 not run, and 5 pending native-device scenarios. Dark mode is visible in the captured screenshot; the automated persistence assertion requires review. The browser report captured no runtime errors. The API failure test simulated an unsuccessful request.

## Limitations

The web evidence covers the tested browser environment; it is not proof of native Android/iOS reminder delivery. Native notification scheduling and delivery, incomplete browser cases, and actual store publication remain unverified. The Figma exports are design references, not application screenshots. This is an academic prototype, not a store-approved production release.
