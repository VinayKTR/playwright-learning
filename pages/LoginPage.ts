/** WHY `import type`, not `import`: we only need these as types, not as running code. */
import type { Locator, Page } from '@playwright/test';

/** WHY `class`, not separate functions: the locators and actions share one `page`. */
export class LoginPage {
  /**
   * TYPE: Locator
   * WHY readonly: prevents reassigning it by mistake.
   * WHY not private: the step file needs it for expect().
   */
  readonly error: Locator;

  /** TYPE: Locator. Same reasons as above. */
  readonly title: Locator;

  /**
   * RETURNS: a LoginPage object, when called with `new`.
   * WHY private page: steps should call login(), not use the tab through this class.
   * WHY no async: constructors can't be async, and creating locators needs no waiting.
   */
  constructor(private readonly page: Page) {
    /**
     * RETURNS: Locator
     * WHY locator(): finds by CSS, so it can use the site's data-test attribute.
     * WHY not getByTestId(): by default it looks for data-testid, not data-test.
     * WHY not getByText(): the error wording changes from case to case.
     */
    this.error = page.locator('[data-test="error"]');

    /**
     * RETURNS: Locator
     * WHY getByText(): "Products" is plain visible text.
     * WHY not getByRole('heading'): the site uses a <span>, not a heading tag.
     * WHY exact: avoids matching longer text that contains "products".
     */
    this.title = page.getByText('Products', { exact: true });
  }

  /**
   * RETURNS: Promise<void> (finishes later, gives back no value)
   * WHY goto(), not click(): we're opening an address, not using a link.
   */
  async open(): Promise<void> {
    await this.page.goto('/');
  }

  /**
   * RETURNS: Promise<void>
   * WHY string: usernames and passwords are text.
   */
  async login(username: string, password: string): Promise<void> {
    /**
     * getByPlaceholder() RETURNS Locator; fill() RETURNS Promise<void>.
     * WHY not getByLabel(): these boxes have no visible label, only hint text.
     * WHY fill(), not pressSequentially(): fill clears the box and enters the
     * text at once. Use the other only if the site reacts to each key press.
     */
    await this.page.getByPlaceholder('Username').fill(username);
    await this.page.getByPlaceholder('Password').fill(password);

    /**
     * getByRole() RETURNS Locator; click() RETURNS Promise<void>.
     * WHY getByRole(): finds it the way a user sees it, a button named Login.
     * WHY not getByText(): it could match other text containing "Login".
     */
    await this.page.getByRole('button', { name: 'Login' }).click();
  }
}