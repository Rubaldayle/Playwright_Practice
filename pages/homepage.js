const{expect}=require('@playwright/test') 

class homePage{

constructor(page)
{
    this.page=page;
    this.manageoption="//span[text()='Manage']";
    this.menu="//img[@alt='menu']";
    this.logoutButton="//button[text()='Sign out']";
    this.loginPageVisible="//div[@class='content']";
}
async verifyManageOption()
{
    await expect(this.page.locator(this.manageoption)).toBeVisible();
}

async homeApplication()
{
    await this.page.click(this.menu);
    await this.page.click(this.logoutButton);
   }
async verifyLoginPageVisible()
{
    await expect(this.page.locator(this.loginPageVisible)).toBeVisible();
}
}
module.exports = homePage;