class checkoutPage{
    constructor(page){
        this.page=page
        this.shoopingcart="//span[@class='shopping_cart_badge']"
        this.checkout="#checkout"
    }
    async checkOutApplication(){
    await this.page.click(this.shoopingcart)
    await this.page.click(this.checkout)
        
    }

}
module.exports=checkoutPage;