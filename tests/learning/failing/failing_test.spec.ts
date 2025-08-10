import { test } from "@playwright/test";

test("Failing Test", async ({ page }) => {
  await page.goto("http://tredgate.com/pmtool");
  await page.locator("#username222").fill("pw_academy");
});
