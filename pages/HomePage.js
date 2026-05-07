
const BasePage = require('./BasePage');

class HomePage extends BasePage {
  constructor(page) {
    super(page);
    this.loginLink = 'a[href="/login"]';
    this.productsLink = 'a[href="/products"]';
    this.cartLink = 'a[href="/view_cart"]';
  }

  async goToLoginPage() {
    await this.clickOnElement(this.loginLink);
  }

  async goToProducts() {
    await this.clickOnElement(this.productsLink);
  }

  async goToCart() {
    await this.clickOnElement(this.cartLink);
  }
}

module.exports = HomePage;