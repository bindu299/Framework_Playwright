
const BasePage = require('./BasePage');

class LoginPage extends BasePage {

  constructor(page) {
    super(page);
   
    this.email = 'input[data-qa="login-email"]';
    this.password = 'input[data-qa="login-password"]';
    this.loginBtn = 'button[data-qa="login-button"]';
  }

  async login(email, password) {
    await this.enterValue(this.email, email);
    await this.enterValue(this.password, password);
    await this.clickOnElement(this.loginBtn);
  }
}

module.exports = LoginPage;