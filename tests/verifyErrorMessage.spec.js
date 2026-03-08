const {test, expect} = require('@playwright/test');

test("Verify Error Message", async function({page}){

  await page.goto("https://www.saucedemo.com/")

  //await page.waitForEvent(5000)

  await page.getByPlaceholder("Username").fill("standard_user", {delay : 500})

  await page.locator("//input [@type='password']").fill("secret_sauce123", {delay : 500})

  await page.locator("//input[@type='submit']").click()
    
  const errormsg = await page.locator("//h3[@data-test='error']").textContent();
  console.log("Error Message:", errormsg);

  await expect(page.locator("//h3[@data-test='error']")).toContainText("Epic sadface: Username and password do not match any user in this service")
  
});
