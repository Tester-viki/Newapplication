const { test, expect } = require('@playwright/test');

test('Locators', async ({ page }) => {

    await page.goto('https://dotesthere.com/');
    await page.screenshot({
        path: 'entering1-login.png',
        fullPage: true
        });
    
    await page.click ('body > main:nth-child(2) > aside:nth-child(1) > nav:nth-child(1) > ul:nth-child(1) > li:nth-child(11) > a:nth-child(1)')
    await page.selectOption('#dropdown', 'Option 2');    
   
    await page.waitForTimeout(3000);

    await page.close();
    // await page.click('')

    });