const{test, expect}=require('@playwright/test')
const loginPage=require("../pages/sauce_loginpage")
const homePage=require("../pages/sause_homepage")
const checkoutPage=require("../pages/sause_checkoutpage")
const checkoutDetailPage=require("../pages/sause_checkdetailpage")

test("Verify sauce practice website using POM", async function ({page}) {
    await page.goto("https://www.saucedemo.com/");
     
    const loginpage=new loginPage(page)
    await loginpage.loginApplication("standard_user","secret_sauce")
    
    const homepage=new homePage(page)
    await homepage.homePageApplication()

    const checkoutpage = new checkoutPage(page)
    await checkoutpage.checkOutApplication()
   
    const checkoutdetailpage = new checkoutDetailPage(page)
    await checkoutdetailpage.checkoutDetailPageApplication("Rubal", "Dayle", "452001")
  
})