const {test, expect} = require('@playwright/test');

test("Verify Error Message", async function({page}){

    
   console.log(await page.viewportSize().width)
   console.log(await page.viewportSize().height)
      
   await page.goto("https://www.saucedemo.com/")


  await page.getByPlaceholder("Username").fill("standard_user", {delay : 500})

  await page.locator("//input [@type='password']").fill("secret_sauce123", {delay : 500})

  await page.locator("//input[@type='submit']").click()
    
  
});
