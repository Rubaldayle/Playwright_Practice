class loginPage{
constructor(page)
{
    this.page=page
    this.username="//input[@placeholder='Username']"
    this.password="//input[@placeholder='Password']"
    this.loginButton="#login-button"
    }

async loginApplication(user, pass){
    await this.page.fill(this.username, user)
    await this.page.fill(this.password, pass)
    await this.page.click(this.loginButton)
    }
}
module.exports=loginPage;