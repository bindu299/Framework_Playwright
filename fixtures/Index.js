const base = require('@playwright/test');
require('dotenv').config();

const LoginPage = require('../pages/LoginPage');
const HomePage = require('../pages/HomePage');
const ProductPage = require('../pages/ProductPage');
const CartPage = require('../pages/CartPage');

const test = base.test.extend({

  baseURL: async ({}, use) => {
    await use(process.env.BASE_URL);
  },

  // Logged-in Page (used in only in Login.spec.js file and read data from excel)
  loginPage: async ({ page }, use) => {
    await page.goto('/');
    await page.click('a[href="/login"]');
    await use(new LoginPage(page));
  },

  // Logged-in Page (Reusable)
  loggedInPage: async ({ page }, use) => {
    await page.goto('/');

    const loginPage = new LoginPage(page);

    await page.click('a[href="/login"]');
    await loginPage.loginFixture(
      process.env.USER_EMAIL,
      process.env.USER_PASSWORD
    );

    await use(page);
  },

   homePage: async ({ loggedInPage }, use) => {
    await use(new HomePage(loggedInPage));
  },

  productPage: async ({ page }, use) => {
    await use(new ProductPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  }

});

module.exports = { test, expect: base.expect };