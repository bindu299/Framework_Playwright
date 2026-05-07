const { test, expect } = require('../fixtures');
const Helper = require('../util/Helper');

const user = Helper.readExcel('../Project/util/testData/DataFile.xlsx','Login');

test.describe('Login Functionality', () => {

test(`Valid Login : ${user[0].Email}`, async ({ loginPage }) => {

   await loginPage.login(user[0]);

   await expect(loginPage.page.locator('a:has-text("Logged in as")')).toBeVisible();
   
});
});

