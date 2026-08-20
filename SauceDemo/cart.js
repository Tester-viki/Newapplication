export class Cart {
  constructor(page) {
    this.page = page;
    this.size = page.locator('#product-select-option-0');
    this.color = page.locator('#product-select-option-1');
    this.addtocart = page.locator('#add');
    this.checkout = page.getByRole('link', { name: 'Check Out' });
  }

  async selectMediumAndRed() {
    await this.size.selectOption({ label: 'M' });
    await this.color.selectOption({ label: 'Red' });

    return {
      size: (await this.size.locator('option:checked').textContent()).trim(),
      color: (await this.color.locator('option:checked').textContent()).trim(),
    };
  }

  async addToCart() {
    await this.addtocart.click();
    await this.page.waitForSelector('#cart-animation', { state: 'visible' });
    await this.page.waitForSelector('#cart-animation', { state: 'hidden' });
    await this.page.waitForFunction(async () => {
      const r = await fetch('/cart.js');
      const cart = await r.json();
      return cart.item_count > 0;
    });
  }

  async checkoutCart() {
    await Promise.all([
      this.checkout.click(),
      this.page.waitForURL('**/cart'),
    ]);
  }
}
