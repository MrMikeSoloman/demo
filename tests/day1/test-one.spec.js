import {test} from '@playwright/test';

test("test number 1",  async ({page}) => {

    await page.goto("http://localhost:5173/");

});

test("test number 2", async ({ page }) => {
  await page.goto("http://localhost:5173/");
});