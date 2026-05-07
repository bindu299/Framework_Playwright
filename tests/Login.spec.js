const { test, expect } = require('../fixtures');
const Helper = require('../util/Helper');

const users = Helper.readExcel('../Project/util/testData/DataFile.xlsx');
console.log(users);
test.describe('Login Functionality', () => {

  for(const data of users)
    {
console.log(data.Email);
test(`valid Login : ${data.Email}`, async ({homePage,loginPage }) => {

   await homePage.goToLoginPage();
   await loginPage.login(data.Email, data.Password);

   await expect(loginPage.page.locator('a:has-text("Logged in as")')).toBeVisible();
   
});
}
});

