export class order {
  constructor(page) {
            this.page = page;
            this.addnote = page.locator('#note');
            this.checkoutBtn = page.locator('#checkout');
            
  }
    async addNote(note) {
    await this.addnote.fill(note);
     }

    async checkout() {
    await this.checkoutBtn.click();
     }

}