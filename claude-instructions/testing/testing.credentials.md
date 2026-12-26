# Testing credentials

What a test needs to log in and reach a real server, and where each value lives. This file is committed, so it holds names and rules, never values.

**Not in use yet.** The app calls no API and has no login. Fill in the "to decide" cells when the API lands.

## Where the values live

- `.env.local`: the real values, on your machine only. `.gitignore` already blocks it.
- `.env.example`: the same names with empty values, committed. Create it together with the first variable.

| Name                | What it is                                         | Value              |
| ------------------- | -------------------------------------------------- | ------------------ |
| `VITE_API_URL`      | the API the app calls: staging, never production   | staging: to decide |
| `TEST_ADMIN_LOGIN`  | login name of the test admin                       | in `.env.local`    |
| `TEST_ADMIN_SECRET` | the test admin's password or staging one-time code | in `.env.local`    |

- Vite puts every `VITE_` variable into the code sent to the browser, where anyone can read it. The API address may be public; a login may not, so the `TEST_` names never get that prefix.
- Vite reads `.env.local` by itself, Playwright doesn't. Its config loads the file (Node: `process.loadEnvFile('.env.local')`).

## Test accounts

Name an account by its role, never by its login or phone number.

| Role             | Used for                                                | State before each test |
| ---------------- | ------------------------------------------------------- | ---------------------- |
| test admin       | logging in; a staging account, never a personal one     | to decide              |
| test target user | being banned, suspended or deleted; one per status used | to decide              |

A test that changes a target user puts it back or creates a new one. Otherwise the next run starts with a user who is already banned.

## Rules

- Log in fresh in each run. Don't assume an earlier token still works.
- No login, code or token in a test file, report, screenshot, issue or commit.
- If a value leaks, change it on staging first, then clean up.
