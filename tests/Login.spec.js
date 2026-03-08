const {test, expect} = require('@playwright/test');

test("Verify login", async function({page}){

  await page.goto("https://www.saucedemo.com/")

  //await page.waitForEvent(5000)

  await page.getByPlaceholder("Username").fill("standard_user", {delay : 500})

  await page.locator("//input [@type='password']").fill("secret_sauce1", {delay : 500})

  await page.locator("//input[@type='submit']").click()

  await expect(page).toHaveURL(/inventory.html/)
  
  //await page.waitForTimeout(5000)

});
