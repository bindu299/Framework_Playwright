const BasePage = require('./BasePage');

class CheckoutPage extends BasePage {
  constructor(page) {
    super(page);
    this.placeOrderBtn = 'a:has-text("Place Order")';
    this.name = 'input[name="name_on_card"]';
    this.cardNumber = 'input[name="card_number"]';
    this.cvc = 'input[name="cvc"]';
    this.expiryMonth = 'input[name="expiry_month"]';
    this.expiryYear = 'input[name="expiry_year"]';
    this.payBtn = 'button:has-text("Pay and Confirm Order")';
  }

  async placeOrder() {
    await this.clickOnElement(this.placeOrderBtn);
  }

  async enterPaymentDetails(details) {
    await this.enterValue(this.name, details.Name);
    await this.enterValue(this.cardNumber, details.CardNumber);
    await this.enterValue(this.cvc, details.CVC);
    await this.enterValue(this.expiryMonth, details.ExpiryMonth);
    await this.enterValue(this.expiryYear, details.ExpiryYear);
  }

  async confirmOrder() {
    await this.clickOnElement(this.payBtn);
  }

  async isOrderSuccessful() {
    return await this.page.isVisible(this.successMsg);
  }
}

module.exports = CheckoutPage;