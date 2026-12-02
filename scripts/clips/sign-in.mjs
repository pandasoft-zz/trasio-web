// Signs in to the stage and saves the session to scripts/clips/.auth.json
// (git-ignored) for the clips with `signIn: true`.
//
//   node scripts/clips/sign-in.mjs            the test user from Windows Credential Manager
//   node scripts/clips/sign-in.mjs --manual   a visible Chrome; sign in by hand
//
// The test user is the generic credential "trasio-stage-test" (another one:
// TRASIO_CREDENTIAL=<target>), read by credential.py. See docs/content.md.
import { chromium } from 'playwright-core';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { APP } from './scenarios.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const AUTH = path.join(HERE, '.auth.json');
const manual = process.argv.includes('--manual');

const signedIn = async (page) => {
  if (!page.url().startsWith(APP)) return false;
  const text = await page.locator('body').innerText().catch(() => '');
  return Boolean(text) && !/Přihlásit se|Sign in/.test(text);
};

const browser = await chromium.launch({ channel: 'chrome', headless: !manual, args: ['--lang=cs-CZ'] });
const ctx = await browser.newContext({ viewport: manual ? null : { width: 1200, height: 800 }, locale: 'cs-CZ' });
const page = await ctx.newPage();
await page.goto(`${APP}/map`);
await page.getByRole('button', { name: 'Přihlásit se', exact: true }).waitFor();

if (manual) {
  console.log('Sign in in the Chrome window…');
  while (!(await signedIn(page))) {
    if (page.isClosed()) {
      console.log('The window was closed before sign-in. Nothing saved.');
      process.exit(1);
    }
    await page.waitForTimeout(2000).catch(() => {});
  }
} else {
  const target = process.env.TRASIO_CREDENTIAL ?? 'trasio-stage-test';
  const { user, password } = JSON.parse(execFileSync('python', [path.join(HERE, 'credential.py'), target], { encoding: 'utf8' }));
  await page.getByRole('button', { name: 'Přihlásit se', exact: true }).click();
  await page.getByRole('button', { name: 'Přihlásit se přes účet' }).click();
  // Zitadel login: the login name, then the password.
  await page.locator('input[name="loginName"]').fill(user);
  await page.locator('button[type="submit"]', { hasText: /Continue|Pokračovat|Weiter/ }).click();
  await page.locator('input[name="password"]').fill(password);
  await page.locator('button[type="submit"]', { hasText: /Continue|Pokračovat|Weiter/ }).click();
  await page.waitForURL((u) => u.href.startsWith(APP), { timeout: 30000 });
  for (let i = 0; i < 15 && !(await signedIn(page)); i++) await page.waitForTimeout(1000);
  if (!(await signedIn(page))) {
    console.log('Sign-in did not finish. Nothing saved.');
    await browser.close();
    process.exit(1);
  }
}

await page.waitForTimeout(2000);
// The app keeps the tokens in sessionStorage, which storageState leaves
// out; record.mjs puts them back before the page loads.
const state = await ctx.storageState({ indexedDB: true });
state.sessionStorage = await page.evaluate(() => Object.fromEntries(Object.entries(sessionStorage)));
fs.writeFileSync(AUTH, JSON.stringify(state));
console.log(`Signed in. Saved ${AUTH} (${Object.keys(state.sessionStorage).length} session keys)`);
await browser.close();
