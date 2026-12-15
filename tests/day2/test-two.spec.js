import {test} from '@playwright/test';


test.describe("test suite for home page", () => {
    test("test example1", async ({ page }) => {
      await page.goto("http://localhost:5173/");
    });

    test("test example2", async ({ page }) => {
      await page.goto("http://localhost:5173/");
    });
});