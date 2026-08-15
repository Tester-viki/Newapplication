# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: SauceDemo\Selection.spec.js >> Complete purchase flow
- Location: SauceDemo\Selection.spec.js:8:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
TypeError: orderPage.checkout is not a function
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e3]:
      - generic [ref=e5]:
        - search:
          - button "Submit" [ref=e6] [cursor=pointer]
          - textbox "Search" [ref=e7]
      - navigation [ref=e9]:
        - link "Search" [ref=e10] [cursor=pointer]:
          - /url: /search
        - link "About Us" [ref=e11] [cursor=pointer]:
          - /url: /pages/about-us
        - link "Log In" [ref=e12] [cursor=pointer]:
          - /url: /account/login
        - link "Sign up" [ref=e13] [cursor=pointer]:
          - /url: /account/register
      - generic [ref=e15]:
        - link "My Cart (1)" [active] [ref=e16] [cursor=pointer]:
          - /url: "#"
          - text: My Cart
          - generic [ref=e17]: (1)
        - link "Check Out" [ref=e18] [cursor=pointer]:
          - /url: /cart
    - generic [ref=e21]:
      - heading "Sauce Demo" [level=1] [ref=e23]:
        - link "Sauce Demo" [ref=e24] [cursor=pointer]:
          - /url: /
          - img "Sauce Demo" [ref=e25]
      - heading "Just a demo site showing off what Sauce can do." [level=3] [ref=e28]
  - generic [ref=e29]:
    - navigation [ref=e31]:
      - list [ref=e32]:
        - listitem [ref=e33]:
          - link "Home" [ref=e34] [cursor=pointer]:
            - /url: /
        - listitem [ref=e35]:
          - link "Catalog" [ref=e36] [cursor=pointer]:
            - /url: /collections/all
        - listitem [ref=e37]:
          - link "Blog" [ref=e38] [cursor=pointer]:
            - /url: /blogs/news
        - listitem [ref=e39]:
          - link "About Us" [ref=e40] [cursor=pointer]:
            - /url: /pages/about-us
        - listitem [ref=e41]:
          - link "Wish list" [ref=e42] [cursor=pointer]:
            - /url: "#sauce-show-wish-list"
        - listitem [ref=e43]:
          - link "Refer a friend" [ref=e44] [cursor=pointer]:
            - /url: "#sauce-show-refer-friend"
      - generic [ref=e45]:
        - link [ref=e46] [cursor=pointer]:
          - /url: http://www.facebook.com/shopify
        - link [ref=e47] [cursor=pointer]:
          - /url: http://www.twitter.com/sauce_io
        - link [ref=e48] [cursor=pointer]:
          - /url: http://www.instagram.com/shopify
        - link [ref=e49] [cursor=pointer]:
          - /url: http://www.pinterest.com/chrisjhoughton/awesome-facebook-integration/
        - link [ref=e50] [cursor=pointer]:
          - /url: /blogs/news.atom
    - generic [ref=e52]:
      - generic [ref=e53]:
        - link "Home" [ref=e55] [cursor=pointer]:
          - /url: /
        - text: —
        - generic [ref=e56]:
          - link "Frontpage" [ref=e57] [cursor=pointer]:
            - /url: /collections/frontpage
          - text: —
          - link "Noir jacket" [ref=e58] [cursor=pointer]:
            - /url: /products/noir-jacket
      - generic [ref=e59]:
        - img "Product Image" [ref=e61]
        - generic [ref=e63]:
          - heading "Noir jacket" [level=1] [ref=e64]
          - heading "£60.00" [level=2] [ref=e65]
          - generic [ref=e66]:
            - generic [ref=e67]:
              - generic [ref=e68]: Size
              - combobox "Size" [ref=e69]:
                - option "S"
                - option "M" [selected]
                - option "L"
            - generic [ref=e70]:
              - generic [ref=e71]: Color
              - combobox "Color" [ref=e72]:
                - option "Blue"
                - option "Red" [selected]
          - button "Add to Cart" [ref=e73] [cursor=pointer]
        - generic [ref=e75]:
          - text: This area is populated by the product description. If you ever run out of things to say about what you're selling then take a look at
          - link "9 ways to write compelling product descriptions" [ref=e76] [cursor=pointer]:
            - /url: http://www.shopify.ca/blog/8211159-9-simple-ways-to-write-product-descriptions-that-sell
          - text: . In Theme Settings you can also change render the product description to the write of the product images.
        - generic [ref=e77]:
          - heading "You Might Also Like..." [level=2] [ref=e78]
          - link "Grey jacket Grey jacket £55.00" [ref=e80] [cursor=pointer]:
            - /url: /collections/frontpage/products/grey-jacket
            - img "Grey jacket" [ref=e81]
            - heading "Grey jacket" [level=3] [ref=e82]
            - heading "£55.00" [level=4] [ref=e83]
          - link "Striped top Striped top £50.00" [ref=e85] [cursor=pointer]:
            - /url: /collections/frontpage/products/striped-top
            - img "Striped top" [ref=e86]
            - heading "Striped top" [level=3] [ref=e87]
            - heading "£50.00" [level=4] [ref=e88]
    - contentinfo [ref=e89]:
      - generic [ref=e90]:
        - navigation [ref=e92]:
          - heading "Footer" [level=2] [ref=e93]
          - link "Search" [ref=e94] [cursor=pointer]:
            - /url: /search
          - link "About Us" [ref=e95] [cursor=pointer]:
            - /url: /pages/about-us
        - generic [ref=e97]:
          - heading "About Us" [level=2] [ref=e98]
          - paragraph [ref=e100]:
            - strong [ref=e101]:
              - text: This is a demo site created for
              - link "Sauce" [ref=e102] [cursor=pointer]:
                - /url: http://sauceapp.io
            - text: ", an awesome new way to make your Shopify site social. Sauce allows you to let customers to share what they purchase to their friends, and see what their friends have purchased or \"wanted\" on your store."
        - generic [ref=e104]:
          - img "We accept Amex" [ref=e105]
          - img "We accept Visa" [ref=e106]
          - img "We accept Mastercard" [ref=e107]
      - generic [ref=e108]:
        - generic [ref=e110]:
          - text: Copyright © 2026 Sauce Demo.
          - link "Shopping Cart by Shopify" [ref=e111] [cursor=pointer]:
            - /url: https://www.shopify.co.uk/tour/shopping-cart?utm_campaign=poweredby&utm_medium=shopify&utm_source=onlinestore
          - text: .
        - navigation [ref=e113]:
          - link "Search" [ref=e114] [cursor=pointer]:
            - /url: /search
          - link "About Us" [ref=e115] [cursor=pointer]:
            - /url: /pages/about-us
```

# Test source

```ts
  1  | import { expect, test } from '@playwright/test';
  2  | import { Menu } from './Menu.js';
  3  | import { Cart } from './cart.js';
  4  | import { order } from './order.js';
  5  | 
  6  | 
  7  | 
  8  | test('Complete purchase flow', async ({ page }) => {
  9  | 
  10 |     const menu = new Menu(page);
  11 |     const cart = new Cart(page);
  12 |     const orderPage = new order(page);
  13 | 
  14 |     await menu.goto();
  15 |     await page.mouse.wheel(0, 250);
  16 |     await menu.selectShirt2();
  17 |     
  18 |     await page.mouse.wheel(0, 250);
  19 |     const { size, color } = await cart.selectMediumAndRed();
  20 |     console.log(`Selected size: ${size}`);
  21 |     console.log(`Selected colour: ${color}`);
  22 |     await cart.addToCart();
  23 |     await cart.checkoutCart();
  24 | 
  25 |     await orderPage.addNote('for Menika');
> 26 |     await orderPage.checkout();
     |                     ^ TypeError: orderPage.checkout is not a function
  27 |     
  28 |     // await expect(page).toHaveURL(/checkout/);
  29 |     
  30 | 
  31 | })
  32 | 
```