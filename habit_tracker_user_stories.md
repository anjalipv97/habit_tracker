# Habitt — User stories and acceptance criteria

## US01 — Register a local account

As someone new to Habitt, I want to register with my name, email and password so that my own habits can be saved separately.

- Valid name, email, password and matching confirmation are required.
- Duplicate email addresses are rejected after whitespace/case normalization.
- The new account opens Home; no plaintext password is saved.

## US02 — Log in and log out

As a returning user, I want to sign in with my registered email and password so that I can access my saved habits.

- Incorrect credentials show an error and do not open protected screens.
- A correct login restores that user's data; logout returns to the authentication flow and cancels scheduled reminders on that device.

## US03 — Review daily progress

As a user, I want to see today's habit list and progress so that I know what remains.

- Show a list with dynamically calculated completed/total counts.
- Tapping a habit opens details; completion can be toggled.
- A new calendar day begins with a separate completion record.

## US04 — Add and manage habits

As a user, I want to create, view, edit and remove routines so that the tracker reflects my goals.

- Name is mandatory; description is optional; reminder time must be valid 24-hour HH:MM.
- I can open details, edit the habit and notes, and change completion.
- Deletion requires explicit confirmation.

## US05 — Favorites

As a user, I want to mark selected habits as favorites
so that I can access them quickly.

Acceptance criteria:

- Tapping the heart icon toggles the favorite status.
- Favorited habits appear on the Favorites screen.
- Removing a favorite does not delete the habit.

## US06 — Persist local data

As a user, I want habits, completion history, favorites, notes and preferences to survive app restarts.

- Data is restored for the selected local account; accounts do not share profiles.
- Preference changes and saved notes persist after reopening.
- Storage failures are reported rather than represented as a successful save.

## US07 — External API

As a user, I want to retrieve an inspirational quote so that I have a fresh prompt for my routine.

- Daily Inspiration fetches a quote and its author from DummyJSON.
- Loading and failure states are visible, and a refresh action is provided.

## US08 — Settings

As a user, I want to personalize my experience via a settings menu.

- Menu navigation opens actual corresponding feature screens.
- Light/dark themes update the interface and survive restarts.
- English/Malayalam control labels change immediately; original user content remains unchanged.
- Profile and local data deletion are available.

## US09 — Notifications

As a user, I want to configure daily and individual habit reminders so that I can receive alerts.

- Native scheduling requires notification permission.
- Saving settings changes the daily schedule; enabled habit reminders create their own daily schedule.
- Disabling reminders or deleting a habit cancels its scheduled alert.
- A native five-second test alert is available; the web preview explicitly explains the platform limitation.
