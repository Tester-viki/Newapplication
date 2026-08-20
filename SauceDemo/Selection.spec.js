import { expect, test } from '@playwright/test';
import { Menu } from './Menu.js';
import { Cart } from './cart.js';
import { order } from './order.js';
import { payments } from './payment.js';


test('Complete purchase flow', async ({ page }) => {

    const menu = new Menu(page);
    const cart = new Cart(page);
    const orderPage = new order(page);
    const payment = new payments(page);

    await menu.goto();
    await page.mouse.wheel(0, 250);
    await menu.selectShirt2();
    
    await page.mouse.wheel(0, 250);
    const { size, color } = await cart.selectMediumAndRed();
    console.log(`Selected size: ${size}`);
    console.log(`Selected colour: ${color}`);
    await cart.addToCart();
    await cart.checkoutCart();
    await page.waitForTimeout(4000)

    await orderPage.addNote('for Vignesh Raja');
    await orderPage.checkout();

    await payment.fillContactForm(
    'vignesh@example.com',    
    'vignesh',
    'raja',
    'Wells fargo',
    '50 Test',
    '50G test',
    'Chennai',
    '9360948882'

    )
    
    await page.close();
    // await expect(page).toHaveURL(/checkout/);
    

})
