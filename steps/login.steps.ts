/**
 * expect: Playwright's checking function (assertions).
 * WHY here and not in LoginPage: the page object does actions; steps check results.
 */
import { expect } from '@playwright/test';

/**
 * WHY from './fixtures', not 'playwright-bdd': ours know about loginPage.
 * './' means "in this same folder" (steps).
 */
import { Given, When, Then } from './fixtures';

/**
 * Given = the starting point.
 *
 * 1st argument: the text, which must match the line in the feature file.
 * 2nd argument: the function to run when it matches.
 * { loginPage }: asks for our fixture.
 * WHY async/await: opening a page takes time.
 */
Given('I am on the login page', async ({ loginPage }) => {
  await loginPage.open();
});

/**
 * When = the user's action.
 *
 * {string}: matches text in "quotes" and passes it on without the quotes.
 * WHY {string}, not fixed text: one step works for any username and password.
 *
 * @param username - Value of the 1st {string}
 * @param password - Value of the 2nd {string}
 * Fixtures always come first, then the values, in the order they appear.
 */
When('I login as {string} with password {string}', async ({ loginPage }, username: string, password: string) => {
  await loginPage.login(username, password);
});

/**
 * Then = the expected result.
 * WHY both page and loginPage: the URL belongs to the tab, the title to the page object.
 */
Then('I should see the products page', async ({ page, loginPage }) => {
  /**
   * toHaveURL() RETURNS: Promise<void>
   * /inventory/ is a regex: the URL only has to contain "inventory".
   * WHY not a 'text' string: a string must match the full URL.
   */
  await expect(page).toHaveURL(/inventory/);

  /**
   * toBeVisible() RETURNS: Promise<void>
   * WHY not isVisible(): that checks once, immediately. This one keeps
   * retrying, for 5 seconds by default.
   */
  await expect(loginPage.title).toBeVisible();
});

/**
 * @param message - The text in quotes, e.g. "do not match"
 */
Then('I should see a login error containing {string}', async ({ loginPage }, message: string) => {
  /**
   * toContainText() RETURNS: Promise<void>
   * WHY not toHaveText(): with a string, that needs the whole message to match.
   */
  await expect(loginPage.error).toContainText(message);
});