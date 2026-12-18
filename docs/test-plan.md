# Test plan

The following scenarios define expected application behavior. Execution outcomes are documented in [the verification report](verification.md).

| ID | Test | Expected result |
|---|---|---|
| QA01 | Open logged-out app and try direct Home URL | Login is shown; protected screens are inaccessible |
| QA02 | Register a valid unique account | Home opens with four initial habits |
| QA03 | Submit invalid email, short password, mismatched confirmation | Clear validation; no account created |
| QA04 | Logout and try unknown credentials | Rejected; existing data remains unchanged |
| QA05 | Login using valid registered credentials | Home reopens with correct account |
| QA06 | Attempt duplicate email in different casing | Registration rejected |
| QA07 | Add new habit with name, description and valid time | List and denominator update |
| QA08 | Add habit with empty name/invalid time | Validation shown |
| QA09 | Open details, edit name/description/time, save a note | Updated values appear on reopening |
| QA10 | Toggle completion, favorite and open Favorites | Progress updates; selected habit appears in Favorites |
| QA11 | Close/refresh app and re-open | Saved values, completion and preferences remain |
| QA12 | Sign into a second account | Its habits and settings are separate |
| QA13 | Delete a habit and confirm | Habit is removed; total adjusts |
| QA14 | Switch dark mode; navigate away; relaunch | Theme applies on all screens and remains set |
| QA15 | Switch Malayalam then English | UI controls change language; personal content is unchanged |
| QA16 | Open menu items, profile, privacy | Correct screens open; logout returns to login |
| QA17 | Fetch quotes with internet; refresh | Quote and author appear; request can refresh |
| QA18 | Disable network; refresh quote | Error is shown; retry works after reconnection |
| QA19 | Native device: grant permission, enable daily reminders, save | Schedule accepted; verify system delivery at selected time |
| QA20 | Native device: send test, then background app for 5 seconds | OS notification received |
| QA21 | Set individual reminder for a habit and enable habit alerts | Habit alert fires at selected local time |
| QA22 | Turn reminders off; modify/delete habit; logout | Existing affected schedules canceled/rescheduled |
| QA23 | Deny notification permission | Permission denial is reported and delivery is not confirmed |
| QA24 | Web notification screen | Native-only limitation is visible; test button disabled |
| QA25 | Delete a local account and confirm | Account and profile are removed; cannot log in with old credentials |

## Build checks
Run `npm install`, `npx expo install --fix`, `npm test`, `npm run typecheck`, and `npm run build:web`. Check Expo logs for warnings and check native build on the target platform. The automated domain tests are separate from device testing.
