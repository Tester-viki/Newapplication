export class Menu {
  constructor(page) {
    this.page = page;
    this.shirt1 = page.getByRole('heading', { name: 'Grey jacket' });
    this.shirt2 = page.locator("//h3[normalize-space()='Noir jacket']");
    this.shirt3 = page.locator("//h3[normalize-space()='Striped top']");
  }

  async goto() {
    await this.page.goto('https://sauce-demo.myshopify.com/');
  }

  async selectShirt1() {
    await this.shirt1.click();
  }

  async selectShirt2() {
    await this.shirt2.click();
  }

  async selectShirt3() {
    await this.shirt3.click();
  }
}
