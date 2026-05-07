const BasePage = require('./BasePage');

class CartPage extends BasePage {
  constructor(page) {
    super(page);
    this.productName = '.cart_description h4 a';
    this.checkoutBtn = 'a:has-text("Proceed To Checkout")';
  }

  async getProducts() {
    return await this.page.locator(this.productName).allTextContents();
  }

  async proceedToCheckout() {
    await this.clickOnElement(this.checkoutBtn);
  }
}

module.exports = CartPage;