const{test, expect} = require('@playwright/test');

test("Playwright parctice", async function ({page}) {
  
    await page.goto("https://www.tutorialspoint.com/selenium/practice/selenium_automation_practice.php");
    
    await page.getByPlaceholder("First Name").fill("Rubal");

    await page.getByPlaceholder("name@example.com").fill("rubal@gmail.com");

    await page.locator("(//input[@type='radio'])[2]").check();

    await page.getByPlaceholder("Enter Mobile Number").fill("769782828718");

    await page.locator("#dob").fill("2002-11-30");
    await page.waitForTimeout(3000)
    const dob = await page.locator("//input[@name='dob' and @type='date']").inputValue();

    expect(dob).toBe("30-11-2002");

    await page.getByPlaceholder("Enter Subject").fill("Playwright");
    await page.pause();

    await page.locator("(//input[@type='checkbox'])[2]").check();

    await page.locator("//input[@type='file']").setInputFiles("C:/Users/hp/Desktop/My pic.png");

    await page.getByPlaceholder("Currend Address").fill("Patel Nagar");

    await page.locator("#state").selectOption({value : "Uttar Pradesh"});

    await page.locator("#city").selectOption({vale : "Agra"});

    await page.locator("//input[@type='submit']").click();

    
})