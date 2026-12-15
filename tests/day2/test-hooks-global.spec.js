// Global vs. local variable scope
import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  console.log("Before each test is run");
  await page.goto("http://localhost:5173");

  const accountsReceivable = page.getByText("Accounts Receivable");
  await accountsReceivable.click();

  const receivableReports = page.getByText("Receivable Reports");
  await receivableReports.click();

  const receivableList = page.getByText("Receivable List");
  await receivableList.click();
});

test.describe("first describe block", () => {

    test.beforeEach(async ({ page }) => {
      console.log("Before the test in the 1st describe block is run");
    });

    test("1st", async ({ page }) => {
      //   await page.goto("http://localhost:5173");

      //   var accountsReceivable = page.getByText("Accounts Receivable");
      //   await accountsReceivable.click();

      //   var receivableReports = page.getByText("Receivable Reports");
      //   await receivableReports.click();

      //   var receivableList = page.getByText("Receivable List");
      // await receivableList.click();

      await expect(page).toHaveURL(/3\/1\/1/);
      await expect(page.getByText("3-1-1").first()).toBeVisible();
    });


});

test.describe("second describe block", () => {
  test.beforeEach(async ({ page }) => {
    console.log("Before the test in the 2nd describe block is run");
  });

  test("1st", async ({ page }) => {
    //   await page.goto("http://localhost:5173");

    //   var accountsReceivable = page.getByText("Accounts Receivable");
    //   await accountsReceivable.click();

    //   var receivableReports = page.getByText("Receivable Reports");
    //   await receivableReports.click();

    //   var receivableList = page.getByText("Receivable List");
    // await receivableList.click();

    await expect(page).toHaveURL(/3\/1\/1/);
    await expect(page.getByText("3-1-1").first()).toBeVisible();
  });
});


test("has title", async ({ page }) => {
  //   await page.goto("http://localhost:5173");

  //   var accountsReceivable = page.getByText("Accounts Receivable");
  //   await accountsReceivable.click();

  //   var receivableReports = page.getByText("Receivable Reports");
  //   await receivableReports.click();

  //   var receivableList = page.getByText("Receivable List");
  // await receivableList.click();

  await expect(page).toHaveURL(/3\/1\/1/);
  await expect(page.getByText("3-1-1").first()).toBeVisible();
});

// const matches = page.getByText("3-1-1");

// await expect(matches).toHaveCount(2);
// await expect(matches.nth(0)).toBeVisible();
// await expect(matches.nth(1)).toBeVisible();
