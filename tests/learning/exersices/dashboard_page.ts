import { Page } from "@playwright/test";

export class DashboardPage {
  readonly page: Page;
  readonly loginButton: Locator;
  readonly logoutButton: Locator;
  constructor(page: Page) {
    this.page = page;
    this.loginButton = page.locator("#user_dropdown");
    this.logoutButton = page.locator("#logout");
  }
  async clicklogin() {
    await this.loginButton.click();
  }
  async clicklogout() {
    await this.logoutButton.click();
  }
}
