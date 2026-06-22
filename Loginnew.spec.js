const { test, expect } = require('@playwright/test');

test('Locators', async ({ page }) => {

await page.goto('https://www.way2automation.com/automationpracticesite1.html');

await page.click("//div[@class='flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-6 py-2 rounded-2xl transition-colors cursor-pointer']")
await page.waitForTimeout(1000);

await page.fill('#login-username','admin')
await page.waitForTimeout(1000);


await page.fill('#login-password','admin')
await page.waitForTimeout(1000);

await page.click("button[onclick='handleLogin()']")
await page.waitForTimeout(1000);

await page.screenshot({
        path: 'loggingin-login.png',
        fullPage: true
        });

await page.close();
    
 });