/**
 * test: playwright-bdd's version of Playwright's test object. It already
 *       has page, context, browser and request.
 * createBdd: a function that creates Given, When and Then.
 *
 * WHY `as base`: we export our own `test` below, and two things in one
 * file can't share a name. So the original is renamed `base`.
 * WHY not from '@playwright/test': playwright-bdd needs its own version,
 * which includes extra fixtures for running BDD steps.
 */
import { test as base, createBdd } from 'playwright-bdd';

/**
 * WHY not `import type`: we run `new LoginPage()` below, so we need the
 * real class, not only its type.
 */
import { LoginPage } from '../pages/LoginPage';

/**
 * Our own test object: everything in `base`, plus loginPage.
 *
 * extend() RETURNS: a new test object. `base` itself is not changed.
 * <{ loginPage: LoginPage }>: tells TypeScript the fixture's name and type,
 * which gives autocomplete for loginPage.open() and loginPage.login().
 * WHY export: playwright-bdd needs it for the generated tests.
 */
export const test = base.extend<{ loginPage: LoginPage }>({
  /**
   * The fixture. Its name here is the name your steps ask for.
   *
   * @param page - Built-in fixture. Asking for it in { } makes Playwright
   *               create the tab first.
   * @param use  - Function that hands the finished object to the test.
   * RETURNS: Promise<void>. The value goes out through use(), not return.
   */
  loginPage: async ({ page }, use) => {
    /**
     * Before this line: setup.
     * use(): gives loginPage to the steps and waits for the scenario to end.
     * After this line: cleanup (we need none here).
     *
     * WHY not `return new LoginPage(page)`: return ends the function, so
     * there would be no place for cleanup. Playwright requires use().
     * WHY await: without it, the fixture would finish before the test does.
     */
    await use(new LoginPage(page));
  },
});

/**
 * createBdd(test) RETURNS: an object containing Given, When, Then and more.
 * The { } takes out the three we need (this is called destructuring).
 *
 * WHY pass `test`: so the steps know about loginPage. With an empty
 * createBdd(), only the built-in fixtures would be available.
 * WHY export: step files import these from here.
 */
export const { Given, When, Then } = createBdd(test);