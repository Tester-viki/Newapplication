# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: SauceDemo\Selection.spec.js >> Complete purchase flow
- Location: SauceDemo\Selection.spec.js:8:5

# Error details

```
Error: page.waitForURL: Target page, context or browser has been closed
=========================== logs ===========================
waiting for navigation to "**/checkout" until "load"
============================================================
```

# Test source

```ts
  1  | export class Cart {
  2  |   constructor(page) {
  3  |     this.page = page;
  4  |     this.size = page.locator('#product-select-option-0');
  5  |     this.color = page.locator('#product-select-option-1');
  6  |     this.addtocart = page.locator('#add');
  7  |     this.checkout = page.getByRole('link', { name: 'Check Out' });
  8  |   }
  9  | 
  10 |   async selectMediumAndRed() {
  11 |     await this.size.selectOption({ label: 'M' });
  12 |     await this.color.selectOption({ label: 'Red' });
  13 | 
  14 |     return {
  15 |       size: (await this.size.locator('option:checked').textContent()).trim(),
  16 |       color: (await this.color.locator('option:checked').textContent()).trim(),
  17 |     };
  18 |   }
  19 | 
  20 |   async addToCart() {
  21 |     await this.addtocart.click();
  22 |   }
  23 | 
  24 |   async checkoutCart() {
  25 |     await Promise.all([
  26 |       this.checkout.click(),
> 27 |       this.page.waitForURL('**/checkout'),
     |                 ^ Error: page.waitForURL: Target page, context or browser has been closed
  28 |     ]);
  29 |   }
  30 | }
  31 | 
```