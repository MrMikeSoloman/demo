import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("http://localhost:5173/");
});

test("test locators", async ({ page }) => {
  // Get by Tag
  // const backArrowButton = page.locator("svg").last();
  // await backArrowButton.click();
  // await page.waitForTimeout(2000);
  // await backArrowButton.click();

  // By Class <- only for classes we use dot .
  //   const settingsButton = page.locator("path.m5md0gb6l"); //  const settingsButton = page.locator(".m5md0gb6l");
  //   await settingsButton.click();-
  //   const settingsButton = page.locator("[class='m5md0gb6l']");
  //   await settingsButton.click();

  //   // By Attribute value <- any other attributes besides classes we use square brackets
  //   const darkModeButton = page.locator('input[value="dark"]'); //     const darkModeButton = page.locator('[value="dark"]');
  //   await darkModeButton.click();

  // By ID <- we use #
//   const menuButton2 = page.locator("#application-menu-item-2"); // [id="application-menu-item-2"]
//   await menuButton2.click();

  // Chain attributes and atrribute values together
  const menuItem2Expanded = page.locator(
    '#application-menu-item-2[aria-expanded="false"]',
  );
  await expect(menuItem2Expanded).toBeVisible();
});

test("by text locator", async ({ page }) => {

      const generalLedgerButton = page.locator(
        "li #application-menu-item-1 > span.text-center:nth-child(1)",
      );
      await generalLedgerButton.click();

  // by full text content
  const depositInterests = page.locator('span:has-text("Deposits/Interest")');
  await depositInterests.click();

  // by partial text
  const bankRelocation = page.locator(':text("Bank Re")');
  await bankRelocation.click();
  await page.waitForTimeout(4000);
});
