class loginPage{
 
    constructor(page){
        this.page=page
        this.username="#email1"
        this.password="//input[@placeholder='Enter Password']"
        this.loginButton="//button[text()='Sign in']"
    }


    async loginApplication(userName, password)
    {
         await this.page.fill(this.username, userName)
         await this.page.fill(this.password, password)
         await this.page.click(this.loginButton)
         
    }

}

module.exports=loginPage;