const{test, expect} = require('@playwright/test');
const loginPage = require('../pages/LoginPage');
const homePage=require('../pages/homepage');

test("Login to application using POM", async function({page}){
    await page.goto("https://freelance-learn-automation.vercel.app/login");

   const loginpage=new loginPage(page)
   await loginpage.loginApplication("admin@email.com", "admin@123")
   
   const homepage=new homePage(page)
   await homepage.verifyManageOption()
   await homepage.homeApplication()
   await homepage.verifyLoginPageVisible()

})