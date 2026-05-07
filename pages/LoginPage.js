const BasePage = require('./BasePage');

class LoginPage extends BasePage {

  constructor(page) {
    super(page);
   
    this.email = 'input[data-qa="login-email"]';
    this.password = 'input[data-qa="login-password"]';
    this.loginBtn = 'button[data-qa="login-button"]';
  }

  // Read data from excel file
   async login(details) {
    await this.enterValue(this.email, details.Email);
    await this.enterValue(this.password, details.Password);
    await this.clickOnElement(this.loginBtn);
  }

  // Read data from .env file
  async loginFixture(email, password) {
    await this.enterValue(this.email, email);
    await this.enterValue(this.password, password);
    await this.clickOnElement(this.loginBtn);
  }
}

module.exports = LoginPage;