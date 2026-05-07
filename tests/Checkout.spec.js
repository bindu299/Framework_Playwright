const { test, expect } = require('../fixtures/baseTest');
const ProductPage = require('../pages/ProductPage');
const CartPage = require('../pages/CartPage');
const CheckoutPage = require('../pages/CheckoutPage');
const data = require('../utils/testData');

test.describe('Checkout Functionality', () => {

  test('Complete Checkout Flow', async ({ loggedInPage, homePage }) => {

    const product = new ProductPage(loggedInPage);
    const cart = new CartPage(loggedInPage);
    const checkout = new CheckoutPage(loggedInPage);

    await homePage.goToProducts();
    await product.addFirstProductToCart();
    await product.viewCart();

    await cart.proceedToCheckout();
    await checkout.placeOrder();

    await checkout.fillPayment(data.payment);
    await checkout.confirmOrder();

    await expect(loggedInPage.locator('text=Congratulations')).toBeVisible();
  });

});