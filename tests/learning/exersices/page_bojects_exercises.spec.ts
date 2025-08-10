import test from "@playwright/test";
import { LoginPage } from "../../../src/pages/pmtool/login_page.ts";
import { DashboardPage } from "./dashboard_page.ts";
test("Login i Logout", async ({ page }) => {
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);
  await loginPage.openPmtool();
  await loginPage.login("pw_academy", "Playwright321!");
  await dashboardPage.clicklogin();
  await dashboardPage.clicklogout();
});
