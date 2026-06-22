const { test, expect } = require('@playwright/test')

test("Handle dropdowns", async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    await page.mouse.wheel(0, 250);

    await page.fill("#name","Vignesh");
    await page.waitForTimeout(1000)
    await page.fill("#name","Vignesh");
    await page.waitForTimeout(1000)
    await page.fill("#email","vickyrajaidp@gmail.com");
    // await page.waitForTimeout(1000)
    // await page.fill("#phone","9360948882");
    // await page.waitForTimeout(1000)
    // await page.fill("#textarea","50 G 3rd Gandhinagar Idappadi");
    // await page.waitForTimeout(1000)    
    // await page.click("#male")

    //  await page.screenshot({ path: 'AP72.png' });

    await page.mouse.wheel(0, 250);

    await page.click("#female")
    // await page.waitForTimeout(1000);
   
    await page.click("#sunday")
    await page.waitForTimeout(1000)
    await page.click("#monday")
    await page.waitForTimeout(1000)
    await page.click("#tuesday")
    await page.waitForTimeout(1000)


    // await page.locator("#country").selectOption({label:'France'});
    // await page.waitForTimeout(2000)
    // await page.locator("#country").selectOption({label:'Germany'});
    // await page.waitForTimeout(2000)

    // await page.screenshot({ path: 'KA72.png' });
    // await page.click()
    
    //No of dropdowns verifying
    // const option = await page.locator('#country option')
    // await expect(option).toHaveCount(10);

    // Check no of dropdowns in field
    // const option = await page.$$('#country option')
    // console.log ("Number of options:",option.length)

    await page.mouse.wheel(0, 250);

    const selectedColor = 'Red';
    await page.locator('#colors').selectOption(selectedColor)
    console.log(`\x1b[31mSelected value: ${selectedColor}\x1b[0m`);
    await page.waitForTimeout(2000)

  

     await page.close();
    // await page.click()
});
