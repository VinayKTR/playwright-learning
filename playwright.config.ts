/**
 * @file Main Playwright configuration.
 * WHAT: Controls which tests run, in which browser, and what is saved.
 * HOW:  Playwright reads this file automatically on every run;
 *       `bddgen` reads it too, to find the feature and step files.
 * WHY:  Keeps all settings in one place instead of in every test.
 */

/**
 * WHAT: Imports two helpers from Playwright's test library.
 * - defineConfig: wraps our settings.
 * - devices: ready-made browser and device profiles.
 * WHY:  defineConfig gives autocomplete and flags misspelled options in VS Code.
 */
import { defineConfig, devices } from '@playwright/test';

/**
 * WHAT: Imports the BDD helper from playwright-bdd.
 * WHY:  Playwright can't read Gherkin by itself; this connects the two.
 */
import { defineBddConfig } from 'playwright-bdd';

/**
 * WHAT: Tells playwright-bdd where our Gherkin and step files are.
 * HOW:  Returns the path of the folder for generated tests (.features-gen).
 * WHY:  Playwright must run the generated tests, so we store that path.
 * @type {string}
 */
const testDir = defineBddConfig({
  /**
   * WHAT: Every file ending in .feature, in "features" or any subfolder.
   * WHY:  New feature files are picked up without editing this config.
   */
  features: 'features/**/*.feature',

  /**
   * WHAT: Every .ts file in "steps" or any subfolder.
   * WHY:  Finds the step definitions and also fixtures.ts.
   */
  steps: 'steps/**/*.ts',
});

/**
 * WHAT: The Playwright settings.
 * HOW:  "export default" makes them available to the Playwright runner.
 * WHY:  Without the export, Playwright can't see these settings.
 */
export default defineConfig({
  /**
   * WHAT: The folder Playwright looks in for tests.
   * HOW:  Short for `testDir: testDir`, using the variable above.
   * WHY:  Points to the generated BDD tests, not the sample "tests" folder.
   */
  testDir,

  /**
   * WHAT: Lets scenarios run at the same time, even within one feature.
   * WHY:  Faster runs. Each scenario must be independent of the others.
   */
  fullyParallel: false,

  /**
   * WHAT: How many times a failed test is retried.
   * HOW:  condition ? valueIfTrue : valueIfFalse
   *       CI variable is set -> 2 retries; on your Mac -> 0.
   * WHY:  Pipelines can have brief glitches; locally you want to see
   *       a failure immediately.
   */
  retries: process.env.CI ? 2 : 0,

  /**
   * WHAT: Creates an HTML report in the playwright-report folder.
   * HOW:  Open it with `npx playwright show-report`.
   * WHY:  Easy to read steps, errors, screenshots and traces.
   */
  reporter: 'html',

  /**
   * WHAT: Default browser settings shared by all tests.
   * WHY:  Avoids repeating them in each test or project.
   */
  use: {
    /**
     * WHAT: The main website address.
     * HOW:  page.goto('/') opens https://www.saucedemo.com/
     * WHY:  To switch environment (QA, staging), change only this line.
     */
    baseURL: 'https://www.saucedemo.com',

    /**
     * WHAT: Keeps a screenshot only when a test fails.
     * WHY:  Shows what went wrong without filling the disk.
     */
    screenshot: 'only-on-failure',

    /**
     * WHAT: Records a trace for each test and deletes it if the test passes.
     * HOW:  Open it from the HTML report.
     * WHY:  Replays the actions, page snapshots, network and console logs.
     */
    trace: 'retain-on-failure',
  },

  /**
   * WHAT: The list of browsers or devices to run on.
   * HOW:  Each { } is one project; every test runs once per project.
   * WHY:  Add more entries later for cross-browser testing.
   */
  projects: [
    /**
     * WHAT: One project, named "chromium".
     * HOW:  "..." (spread) copies all the Desktop Chrome settings,
     *       such as screen size and user agent, into "use".
     * WHY:  Saves typing them by hand. It runs Playwright's Chromium,
     *       not the Google Chrome app.
     */
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
});