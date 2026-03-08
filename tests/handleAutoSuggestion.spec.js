const{test, expect} = require ('@playwright/test');
test("Verify Application Title", async function ({page}){

    await page.goto("https://www.google.com/");

    await page.locator("textarea[name='q']").fill("Playwright");

    await page.waitForSelector()

})