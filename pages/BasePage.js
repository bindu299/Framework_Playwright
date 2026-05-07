class BasePage {
  constructor(page) {
    this.page = page;
  }

  async navigate(url) {
    await this.page.goto(url);
  }

  async clickOnElement(locator) {
    await this.page.locator(locator).click();
  }

  async enterValue(locator, value) {
    await this.page.locator(locator).fill(value);
    }

  async getText(locator) {
    return await this.page.locator(locator).textContent();
  }

   async isVisible(locator) {
    return await this.page.locator(locator).isVisible();
  }

  async navigate(url) {
    await this.page.goto(url);
  }
}

module.exports = BasePage;    