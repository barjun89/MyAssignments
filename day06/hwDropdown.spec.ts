import {test, expect} from "@playwright/test"
test("Dropdown",async({page})=>{

    await page.goto("https://leafground.com/select.xhtml");
    await page.locator("//select[contains(@class,'ui-selectonemenu')]").selectOption({label:"Selenium"});
    
    const uiToolAutomationCount = await page.locator("//select[contains(@class,'ui-selectonemenu')]/option").count();
    console.log(`The total automation Tool Count is ${uiToolAutomationCount-1}`);
    console.log("The Different automation tool are:");
    for(let i=1;i<uiToolAutomationCount;i++)
    {
        console.log(await page.locator("//select[contains(@class,'ui-selectonemenu')]/option").nth(i).textContent());
    }
    
    await page.locator("//label[text()='Select Country']").click();
    await page.locator("//li[text()='India']").click();

    await page.locator("//div[contains(@id,'city')]").first().click();
    await page.locator("//li[text()='Bengaluru']").click();

    await page.locator("//button[@type='button']").click();
    await page.locator("//li[text()='AWS']").click();
    await page.locator("//button[@type='button']").click();
    await page.locator("//li[text()='Appium']").click();
    await page.locator("//button[@type='button']").click();
    await page.locator("//li[text()='Selenium WebDriver']").click();
    await page.locator("//button[@type='button']").click();
    await page.locator("//li[text()='Playwright']").click();

    await page.locator("//label[text()='Select Language']").click();
    await page.locator("//li[text()='Tamil']").click();
    
    //selectOption({index:2});
    const languageCount = await page.locator("//select[contains(@id,'lang_input')]/option").count();
    console.log(`The Total Language Count is ${languageCount-1}`);
    console.log("The Different Lnguage are:");
    for(let i=1;i<languageCount;i++)
    {
        console.log(await page.locator("//select[contains(@id,'lang_input')]/option").nth(i).textContent());
    }
    

})