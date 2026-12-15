import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
    await page.goto("http://localhost:5173");

    const accountsReceivable = page.getByText("Accounts Receivable");
    await accountsReceivable.click();
    const receivableReports = page.getByText("Receivable Reports");
    await receivableReports.click();
    const receivableList = page.getByText("Receivable List");
    await receivableList.click();
});


// Global scrop vs local scope

// test("3-1-1", async ({ page }) => {
//     await expect(page).toHaveURL(/3\/1\/1/);
//     await expect(page.getByText("3-1-1").first()).toBeVisible();
// });


// test("has title after navigation", async ({ page }) => {
//   await expect(page).toHaveURL(/3\/1\/1/);
//   await expect(page.getByText("3-1-1").first()).toBeVisible();
// });

// test("2", async ({ page }) => {
//   await expect(page).toHaveURL(/3\/1\/1/);
//   await expect(page.getByText("3-1-1").first()).toBeVisible();
// });

// test("3", async ({ page }) => {
//   await expect(page).toHaveURL(/3\/1\/1/);
//   await expect(page.getByText("3-1-1").first()).toBeVisible();
// });
