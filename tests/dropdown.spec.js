const{test, expect} = require('@playwright/test');
const { all } = require('axios');

test("Select Values From Dropdown", async function ({page}) {

    await page.goto("https://freelance-learn-automation.vercel.app/signup");
    
    await page.locator("#state").selectOption({label:"Goa"})

    await page.waitForTimeout(5000)

    await page.locator("#state").selectOption({value:"Bihar"})

    await page.waitForTimeout(5000)

    await page.locator("#state").selectOption({index:5})

    /*const values = await page.locator("#state").textContent();   //return all the value inside state 
    console.log("All the values are", values);

    await expect(values.includes("KashmirJharkhandKarnatakaKeralaMadhya")).toBeTruthy();
    */
     
    //another way to print values 
   let state = await page.$("#state")     //return first matching record only 
   let allElements = await state.$$("option")  //return array of element means all the data
    let ddSatus = false

   for(let i=0; i<allElements.length; i++){
    let element = allElements[i];
    
    let value = await element.textContent();
    if(value.includes("Rajasthan")){
        ddSatus = true;
        break
    }
    console.log(value);
   }
     
   await expect(ddSatus).toBeTruthy();
})
