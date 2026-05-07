const { test, expect } = require('../fixtures/');
const ProductPage = require('../pages/ProductPage');

test.describe('Product Functionality', () => {

  test('Add Product to Cart', async ({homePage,loggedInPage,productPage }) => {

    await homePage.goToProducts();
    await productPage.addFirstProductToCart();

    await expect(loggedInPage.locator('text=Added!')).toBeVisible();
  });

});