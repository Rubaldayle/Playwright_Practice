class homePage
{
    constructor(page)
    {
           this.page=page
           this.heading="//div[text()='Sauce Labs Backpack']"
           this.addtocart="#add-to-cart"

    }

    async homePageApplication(){
        await this.page.click(this.heading)
        await this.page.click(this.addtocart)
    }
}

module.exports=homePage;