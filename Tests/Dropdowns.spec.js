const { test, expect } = require('@playwright/test')

test("Handle dropdowns", async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    await page.mouse.wheel(0, 250);

    await page.fill("#name","Vignesh");
    await page.waitForTimeout(1000)
    await page.fill("#name","Vignesh");
    await page.waitForTimeout(1000)
    await page.fill("#email","vickyrajaidp@gmail.com");
    await page.waitForTimeout(1000)
    await page.fill("#phone","9360948882");
    await page.waitForTimeout(1000)
    await page.fill("#textarea","50 G 3rd Gandhinagar Idappadi");
    await page.waitForTimeout(1000)


    await page.click("#male")
    await page.click("#female")
    await page.waitForTimeout(1000);
    await page.close;

});