const { test, expect } = require('../fixtures');
const ProductPage = require('../pages/ProductPage');
const CartPage = require('../pages/CartPage');

test.describe('Cart Functionality', () => {

  test('Verify Product in Cart', async ({homePage,loggedInPage,productPage, cartPage }) => {


    await homePage.goToProducts();
    await productPage.addFirstProductToCart();
    await productPage.viewCart();

    const items = await cartPage.getProducts();
    await expect(items.length).toBeGreaterThan(0);
  });

});