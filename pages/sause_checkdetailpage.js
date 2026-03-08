class checkoutDetailPage{
    constructor(page){
    this.page=page
    this.firstname="//input[@placeholder='First Name']"
    this.lastname="//input[@placeholder='Last Name']"
    this.zipcode="//input[@placeholder='Zip/Postal Code']"
    this.continuebutton="//input[@type='submit']"
    }
    async checkoutDetailPageApplication(firstN, lastN, zipc){
    await this.page.fill(this.firstname, firstN)
    await this.page.fill(this.lastname, lastN)
    await this.page.fill(this.zipcode, zipc)
    await this.page.click(this.continuebutton)
    }
}
module.exports=checkoutDetailPage;