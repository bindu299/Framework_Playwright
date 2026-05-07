const BasePage = require('./BasePage');

class ProductPage extends BasePage {
  constructor(page) {
    super(page);
    this.firstProductAddBtn = '(//a[text()="Add to cart"])[1]';
    this.continueShoppingBtn = 'button:has-text("Continue Shopping")';
    this.viewCartBtn = 'u:has-text("View Cart")';
  }

  async addFirstProductToCart() {
    await this.clickOnElement(this.firstProductAddBtn);
  }

  async continueShopping() {
    await this.clickOnElement(this.continueShoppingBtn);
  }

  async viewCart() {
    await this.clickOnElement(this.viewCartBtn);
  }
}

module.exports = ProductPage;