import { Page } from "@playwright/test";
import { LoginPage } from "../../../src/pages/pmtool/login_page.ts";

export class DashboardPage {
  readonly page: Page;
  readonly loginButton: Locator;
  readonly logoutButton: Locator;
  constructor(page: Page) {
    this.page = page;
    this.loginButton = page.locator("#user_dropdown");
    this.logoutButton = page.locator("#logout");
  }
  async clicklogin(): Promise<this> {
    await this.loginButton.click();
    return this;
  }
  async clicklogout(): Promise<LoginPage> {
    await this.logoutButton.click();
    return new LoginPage(this.page);
  }
}
