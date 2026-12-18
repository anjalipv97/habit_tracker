import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const base = (process.env.HABITT_URL || "http://localhost:8081").replace(
  /\/$/,
  "",
);
const stamp = new Date().toISOString().replace(/[:.]/g, "-");
const out = path.resolve("evidence", "Habitt_Web_" + stamp);
await fs.mkdir(path.join(out, "screenshots"), { recursive: true });
const results = new Map();
const errors = [];
const screenshots = [];
const email = "habitt-test-" + Date.now() + "@example.com";
const password = "Habitt-Test-Only-2026!";
const habit = "Practice coding";
const edited = "Practice React Native";
const note = "Practiced React Native today.";
let browser, context, page;
let failure;
const unit = spawnSync(process.execPath, ["--test", "tests/model.test.mjs"], {
  encoding: "utf8",
});
await fs.writeFile(
  path.join(out, "unit-tests.txt"),
  (unit.stdout || "") + (unit.stderr || "") + "\nExit status: " + unit.status,
);
const planned = {
  QA01: "Protected screens",
  QA02: "Registration",
  QA03: "Registration validation",
  QA04: "Invalid login",
  QA05: "Valid login",
  QA06: "Duplicate email",
  QA07: "Create habit",
  QA08: "Invalid habit",
  QA09: "Edit habit and notes",
  QA10: "Completion, progress and favorites",
  QA11: "Persistence after reload",
  QA12: "Separate accounts",
  QA13: "Delete habit",
  QA14: "Dark theme persistence",
  QA15: "Language change",
  QA16: "Menu, profile and logout",
  QA17: "Live quote and refresh",
  QA18: "API error and retry (simulated request failure)",
  QA24: "Web reminder limitation",
  QA25: "Delete local account",
};
const native = ["QA19", "QA20", "QA21", "QA22", "QA23"];
// Expo Router may retain inactive screens in the DOM. Ignore hidden matches.
const buttonMatches = (name) => page.getByRole("button", { name, exact: true }).filter({ visible: true });
const b = (name) => buttonMatches(name).last();
const sw = (name) => page.getByRole("switch", { name, exact: true }).filter({ visible: true }).last();
const t = (value) => page.getByText(value, { exact: true }).filter({ visible: true }).first();
const field = (name) =>
  page.getByLabel(name, { exact: true }).filter({ visible: true }).last();
const checkboxes = () => page.getByRole("checkbox").filter({ visible: true });
const visible = async (locator) =>
  locator.waitFor({ state: "visible", timeout: 25000 });
const fill = async (name, value) => field(name).fill(value);
const go = async (route) =>
  page.goto(base + route, { waitUntil: "domcontentloaded" });
const click = async (name) => b(name).click();
const settleRoute = async (route) => {
  await page.waitForURL((url) => url.pathname.replace(/\/$/, "") === route.replace(/\/$/, ""), { timeout: 25000 });
  await page.reload({ waitUntil: "domcontentloaded" });
};
const waitAttr = async (locator, key, value) => {
  await visible(locator);
  for (let i = 0; i < 80; i++) {
    if ((await locator.getAttribute(key)) === value) return;
    await page.waitForTimeout(100);
  }
  throw Error(
    "Expected " +
      key +
      "=" +
      value +
      "; received " +
      (await locator.getAttribute(key)),
  );
};
const shot = async (name, anchor) => {
  if (anchor) await anchor.scrollIntoViewIfNeeded();
  await page.waitForTimeout(350);
  const filename = name + ".png";
  await page.screenshot({
    path: path.join(out, "screenshots", filename),
    fullPage: false,
    scale: "css",
  });
  screenshots.push(filename);
  console.log("Captured " + filename);
};
const test = async (id, fn, { optional = false } = {}) => {
  console.log("Testing " + id + " " + planned[id]);
  try {
    await fn();
    results.set(id, { status: "PASS", detail: "" });
  } catch (e) {
    results.set(id, { status: "FAIL / REVIEW", detail: String(e.message) });
    try {
      await shot("review-" + id);
    } catch {}
    if (!optional) throw e;
  }
};
const registerForm = async (name, mail, pw, confirm) => {
  await fill("Your name", name);
  await fill("Email address", mail);
  await fill("Password", pw);
  await fill("Confirm password", confirm);
};
const login = async (mail, pw) => {
  await fill("Email address", mail);
  await fill("Password", pw);
  await click("Log in");
};
const logout = async () => {
  await go("/settings-menu");
  await click("Log out");
  await visible(b("Log in"));
};
const home = async () => {
  await go("/");
  await visible(b("Add habit"));
};
const quotePattern = "https://dummyjson.com/quotes/random";
const requestQuote = async (navigate) => {
  const response = page.waitForResponse(
    (r) => r.url().startsWith(quotePattern) && r.request().method() === "GET",
    { timeout: 25000 },
  );
  // Attach rejection handler immediately in case navigation fails.
  response.catch(() => {});
  await navigate();
  const res = await response;
  assert(res.ok(), "Live quote request returned HTTP " + res.status());
  const data = await res.json();
  assert(
    typeof data.quote === "string" &&
      data.quote &&
      typeof data.author === "string" &&
      data.author,
    "Quote response incomplete",
  );
  await visible(t(data.quote));
  await visible(t("— " + data.author));
};

try {
  browser = await chromium.launch({ headless: true });
  context = await browser.newContext({
    viewport: { width: 393, height: 852 },
    deviceScaleFactor: 1,
    isMobile: true,
    hasTouch: true,
  });
  page = await context.newPage();
  page.setDefaultTimeout(25000);
  page.on("pageerror", (e) => errors.push("Page error: " + e.message));
  await test("QA01", async () => {
    await go("/");
    await b("Log in").waitFor({ timeout: 90000 });
    assert.equal(await buttonMatches("Add habit").count(), 0);
    await shot("01-login");
    await go("/favorites");
    await visible(b("Log in"));
  });
  await click("Create an account");
  await settleRoute("/signup");
  await visible(b("Create account"));
  await shot("02-signup");
  await test("QA03", async () => {
    await registerForm("Habitt Test", "invalid", "short", "different");
    await click("Create account");
    await visible(t("Please enter a valid email address."));
    await registerForm("Habitt Test", email, "short", "short");
    await click("Create account");
    await visible(t("Use 8–128 characters for your password."));
    await registerForm("Habitt Test", email, password, "mismatch");
    await click("Create account");
    await visible(t("Passwords do not match."));
    await shot("03-registration-validation", t("Passwords do not match."));
  });
  await test("QA02", async () => {
    await registerForm("Habitt Test", email, password, password);
    await click("Create account");
    await b("Add habit").waitFor({ timeout: 90000 });
    assert.equal(await checkboxes().count(), 4);
    await shot("04-home");
  });
  await click("Add habit");
  await settleRoute("/habit-form");
  await test("QA08", async () => {
    await click("Save");
    await visible(t("Enter a habit name containing 1–80 characters."));
    await fill("Habit name", habit);
    await fill("Reminder time (24-hour HH:MM)", "25:00");
    await click("Save");
    await visible(t("Use a valid 24-hour time, such as 08:00."));
    await shot(
      "05-habit-validation",
      t("Use a valid 24-hour time, such as 08:00."),
    );
  });
  await test("QA07", async () => {
    await fill("Description", "Work on a small coding exercise daily.");
    await fill("Reminder time (24-hour HH:MM)", "19:00");
    await shot("06-add-habit", field("Habit name"));
    await click("Save");
    await settleRoute("/detail");
    await visible(b("Mark as completed"));
    await visible(t(habit));
    await home();
    assert.equal(await checkboxes().count(), 5);
    await click(habit);
    await settleRoute("/detail");
    await visible(b("Mark as completed"));
  });
  await test("QA09", async () => {
    await click("Edit habit Habit reminder");
    await settleRoute("/habit-form");
    await fill("Habit name", edited);
    await fill("Description", "Practice a React Native exercise daily.");
    await fill("Reminder time (24-hour HH:MM)", "20:00");
    await click("Save");
    await settleRoute("/detail");
    await visible(t(edited));
    await fill("My notes", note);
    await click("Save");
    await visible(t("Changes saved."));
    await shot("07-habit-detail", field("My notes"));
  });
  const detailUrl = page.url();
  await test("QA10", async () => {
    await click("Mark as completed");
    await visible(b("Completed · tap to undo"));
    await shot("08-completed", b("Completed · tap to undo"));
    await click("Add to favorites");
    await visible(b("Remove from favorites"));
    await home();
    await visible(t("20% Completed"));
    await shot("09-home-progress", t("20% Completed"));
    await go("/favorites");
    await visible(b(edited));
    await shot("10-favorites");
  });
  await test("QA11", async () => {
    await page.goto(detailUrl, { waitUntil: "domcontentloaded" });
    await visible(field("My notes"));
    await shot("11-before-reload", field("My notes"));
    await page.reload({ waitUntil: "domcontentloaded" });
    await visible(field("My notes"));
    assert.equal(await field("My notes").inputValue(), note);
    await visible(b("Completed · tap to undo"));
    await visible(b("Remove from favorites"));
    await shot("12-after-reload", field("My notes"));
  });
  await test("QA16", async () => {
    await home();
    await click("Menu");
    await visible(b("Daily inspiration"));
    await shot("13-settings-menu");
    await page.getByRole("button", { name: /Profile/ }).filter({ visible: true }).last().click();
    await visible(t("Habitt Test"));
    await shot("14-profile");
    await logout();
    await login(email, password);
    await b("Add habit").waitFor({ timeout: 90000 });
  });
  await test(
    "QA17",
    async () => {
      await requestQuote(() => go("/api"));
      await shot("15-live-api-quote");
      await requestQuote(() => click("Refresh quote"));
      await shot("16-refreshed-quote");
    },
    { optional: true },
  );
  await test(
    "QA18",
    async () => {
      await go("/api");
      await visible(t("Daily Inspiration"));
      await page.route(quotePattern, (route) => route.abort());
      try {
        await click("Refresh quote");
        await visible(
          t("Unable to load the quote. Check your connection and try again."),
        );
        await shot("17-api-error");
      } finally {
        await page.unroute(quotePattern);
      }
      await requestQuote(() => click("Refresh quote"));
      await shot("18-api-recovered");
    },
    { optional: true },
  );
  await test("QA14", async () => {
    await go("/settings");
    await visible(sw("Dark mode"));
    await shot("19-light-settings");
    await sw("Dark mode").click();
    await waitAttr(sw("Dark mode"), "aria-checked", "true");
    await shot("20-dark-settings");
    await home();
    await shot("21-dark-home");
    await go("/settings");
    await waitAttr(sw("Dark mode"), "aria-checked", "true");
    await sw("Dark mode").click();
    await waitAttr(sw("Dark mode"), "aria-checked", "false");
  });
  await test("QA15", async () => {
    await click("Language");
    await click("Malayalam");
    await visible(t("ക്രമീകരണങ്ങൾ"));
    await shot("22-malayalam-settings");
    await click("ഭാഷ");
    await click("ഇംഗ്ലീഷ്");
    await visible(t("Settings"));
  });
  await test("QA24", async () => {
    await go("/notifications");
    await visible(t("Notifications"));
    await sw("Enable Notifications").click();
    await waitAttr(sw("Enable Notifications"), "aria-checked", "true");
    await sw("Reminder Time").click();
    await fill("Reminder time (24-hour HH:MM)", "07:30");
    await sw("Habit Alerts").click();
    await click("Save & apply");
    await waitAttr(sw("Enable Notifications"), "aria-checked", "true");
    await visible(
      t(
        "Real scheduled alerts are available on Android and iOS. Web preview cannot deliver background reminders.",
      ),
    );
    assert.equal(await b("Send test notification").isDisabled(), true);
    await shot("23-notification-web-only", b("Send test notification"));
    await page.reload({ waitUntil: "domcontentloaded" });
    await waitAttr(sw("Enable Notifications"), "aria-checked", "true");
    await sw("Reminder Time").click();
    assert.equal(
      await field("Reminder time (24-hour HH:MM)").inputValue(),
      "07:30",
    );
  });
  await test("QA04", async () => {
    await logout();
    await login(email, "Incorrect-password");
    await visible(t("Incorrect email or password."));
    await shot("24-invalid-login", t("Incorrect email or password."));
  });
  await test("QA05", async () => {
    await login(email, password);
    await b("Add habit").waitFor({ timeout: 90000 });
    await visible(b(edited));
  });
  await test("QA06", async () => {
    await logout();
    await click("Create an account");
    await settleRoute("/signup");
    await registerForm("Duplicate", email.toUpperCase(), password, password);
    await click("Create account");
    await visible(t("An account with this email already exists."));
    await shot(
      "25-duplicate-email",
      t("An account with this email already exists."),
    );
  });
  await test("QA12", async () => {
    await registerForm("Second Test", "second-" + email, password, password);
    await click("Create account");
    await b("Add habit").waitFor({ timeout: 90000 });
    assert.equal(await checkboxes().count(), 4);
    assert.equal(await buttonMatches(edited).count(), 0);
    await shot("26-second-account");
    await go("/privacy");
    await click("Delete local account and data");
    await click("Delete");
    await visible(b("Log in"));
    await login(email, password);
    await b("Add habit").waitFor({ timeout: 90000 });
    await visible(b(edited));
  });
  await test("QA13", async () => {
    await click(edited);
    await settleRoute("/detail");
    await page.getByRole("button", { name: /Delete Habit/i }).filter({ visible: true }).last().click();
    await click("Delete");
    await visible(b("Add habit"));
    assert.equal(await buttonMatches(edited).count(), 0);
    assert.equal(await checkboxes().count(), 4);
    await shot("27-after-delete");
  });
  await test("QA25", async () => {
    await go("/privacy");
    await visible(t("Privacy & data"));
    await shot("28-privacy");
    await click("Delete local account and data");
    await click("Delete");
    await visible(b("Log in"));
    await login(email, password);
    await visible(t("Incorrect email or password."));
    await shot(
      "29-account-deletion-verified",
      t("Incorrect email or password."),
    );
  });
} catch (e) {
  failure = String(e.message);
  console.error(failure);
} finally {
  if (context) await context.close().catch(() => {});
  if (browser) await browser.close().catch(() => {});
  const rows = Object.entries(planned)
    .sort()
    .map(([id, label]) => ({
      id,
      label,
      ...(results.get(id) || {
        status: "NOT RUN",
        detail: "Previous step blocked execution.",
      }),
    }));
  for (const id of native)
    rows.push({
      id,
      label: "Native Android notification test",
      status: "PENDING",
      detail: "Requires real native device; web cannot establish delivery.",
    });
  const report = {
    executedAt: new Date().toISOString(),
    url: base,
    viewport: "393 × 852 CSS pixels, 1× device scale",
    testBrowser: "Isolated Playwright Chromium context",
    unitTestExitStatus: unit.status,
    results: rows,
    screenshots,
    pageErrors: errors,
    runnerError: failure || null,
  };
  await fs.writeFile(
    path.join(out, "test-results.json"),
    JSON.stringify(report, null, 2),
  );
  const safe = (s) =>
    String(s)
      .replace(/[\r\n]+/g, " ")
      .replace(/\|/g, "\\|");
  const lines = [
    "# Habitt web verification",
    "",
    "Executed: " + report.executedAt,
    "Target: " + base,
    "Viewport: " + report.viewport,
    "Browser: " + report.testBrowser,
    "Unit-test exit status: " + unit.status,
    "",
    "| Test | Description | Result | Notes |",
    "|---|---|---|---|",
    ...rows.map(
      (r) =>
        "| " + [r.id, r.label, r.status, r.detail].map(safe).join(" | ") + " |",
    ),
    "",
    "## Screenshots",
    "",
    ...screenshots.map((s) => "- screenshots/" + s),
    "",
    "Native reminder delivery is pending. Review any FAIL / REVIEW or NOT RUN entries before submission. These screenshots show real web execution, not native Android.",
    "",
    "## Browser runtime errors",
    "",
    ...(errors.length ? errors : ["None captured."]),
  ];
  if (failure) lines.push("", "## Runner stopped", "", failure);
  await fs.writeFile(path.join(out, "test-report.md"), lines.join("\n") + "\n");
  console.log("\nEvidence folder: " + out);
  if (process.platform === "win32") {
    const zip = out + ".zip";
    const result = spawnSync(
      "powershell.exe",
      [
        "-NoProfile",
        "-NonInteractive",
        "-Command",
        "Compress-Archive -LiteralPath $env:HABITT_EVIDENCE_SOURCE -DestinationPath $env:HABITT_EVIDENCE_ZIP",
      ],
      {
        stdio: "inherit",
        env: {
          ...process.env,
          HABITT_EVIDENCE_SOURCE: out,
          HABITT_EVIDENCE_ZIP: zip,
        },
      },
    );
    if (result.status === 0) console.log("Evidence ZIP: " + zip);
    else console.error("ZIP creation failed; use the evidence folder above.");
  }
  if (
    failure ||
    rows.some((r) => r.status === "FAIL / REVIEW") ||
    unit.status !== 0
  )
    process.exitCode = 1;
}
