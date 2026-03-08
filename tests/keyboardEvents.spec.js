const {test, expect} = require('@playwright/test');

test("Keyboards events in Playwright", async function({page}){
 await page.goto("https://www.google.com/");

 /*await page.locator("textarea[name='q']").fill("Rubal");

 await page.keyboard.press("Enter");  //single key task
  
 await page.keyboard.press("Control+A");   //for shotcut keys like control + A, 
 
 await page.keyboard.press("Control+C");

 await page.keyboard.press("Backspace");

 await page.keyboard.press("Control+V");
*/
 
await page.locator("textarea[name='q']").focus();

await page.keyboard.type("Rubal Dayle!");

await page.keyboard.press("ArrowLeft");

await page.keyboard.down("Shift");

for(let i = 0; i < 'Dayle'.length; i++)
    {
  await page.keyboard.press("ArrowLeft")
}

await page.keyboard.up("Shift");
 
await page.keyboard.press("Backspace")

});