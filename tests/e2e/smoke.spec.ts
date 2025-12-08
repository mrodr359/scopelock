import { test, expect } from "@playwright/test";

test.describe("ScopeLock Public Landing", () => {
  test("should display the home page", async ({ page }) => {
    await page.goto("/");
    expect(await page.title()).toContain("ScopeLock");
    await expect(
      page.locator("text=The Proposal → Project bridge")
    ).toBeVisible();
  });

  test("should redirect unauthenticated users from dashboard", async ({
    page,
  }) => {
    await page.goto("/dashboard");
    expect(page.url()).toContain("/login");
  });
});
