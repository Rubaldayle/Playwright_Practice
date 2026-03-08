const {test, expect} = require('@playwright/test');

test("Verify File upload", async function({page}){
 await page.goto("https://the-internet.herokuapp.com/upload");

 //await page.locator("#file-upload").setInputFiles("C:/Users/hp/Desktop/My pic.png");
  await page.locator("#file-upload").setInputFiles("./uploads/My pic.png");
  await page.locator("#file-submit").click();

 expect(await page.locator("//h3")).toHaveText("File Uploaded!");


});