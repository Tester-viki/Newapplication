export class payments {
  constructor(page) {

    this.page = page;
    this.emailField = page.locator('#email');
    // this.offeronemail = page.locator('#marketing_opt_in');
    this.countrycode =  page.locator('#SelectP0-43').locator('option').nth(132);
    this.firstname = page.getByRole('textbox', { name: 'First name (optional)' });
    this.lastname = page.getByRole('textbox', { name: 'Last name' });
    this.companyField = page.getByRole('textbox', { name: 'Company (optional)' });
    this.address = page.getByRole('combobox', { name: 'Address' });
    this.apartment = page.getByRole('textbox', { name: 'Apartment, suite, etc. (optional)' });
    this.city =  page.getByRole('textbox', { name: 'City' })   
    this.phoneoptional = page.getByRole('textbox', { name: 'Phone (optional)' })
    // this.cardnumber = await page.locator("#save_shipping_information")
    // this.expirationdate = await page.getByRole('checkbox')

  }

  async fillContactForm( email, firstname, lastname, companyField, address, apartment, city, phoneoptional) {
    await this.emailField.fill(email);
    await this.firstname.fill(firstname);
    await this.lastname.fill(lastname);
    await this.companyField.fill(companyField);
    await this.address.fill(address);
    await this.apartment.fill(apartment);
    await this.city.fill(city);
    await this.phoneoptional.fill(phoneoptional);



  }

}