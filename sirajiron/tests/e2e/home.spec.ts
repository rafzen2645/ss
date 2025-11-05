import { test, expect } from "@playwright/test";

test("homepage renders hero", async ({ page }) => {
  await page.goto("http://localhost:3000/en");
  await expect(page.getByRole("heading", { name: /siraj iron/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /explore/i })).toBeVisible();
});
