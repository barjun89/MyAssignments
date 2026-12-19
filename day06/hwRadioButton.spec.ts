import {test, expect} from "@playwright/test"
test("Radio Button",async({page})=>{

    await page.goto("https://leafground.com/radio.xhtml");
    const defaultSelectedBrowser= page.locator("//div[contains(@class,'ui-state-active')]/parent::div/following-sibling::label").nth(3);
    await expect(defaultSelectedBrowser).toHaveText("Safari");
    
    await page.locator("//label[contains(text(),'Firefox')]/preceding-sibling::div").first().click();
    const favouriteBrowser = page.locator("//label[contains(text(),'Firefox')]/preceding-sibling::div").first();
    await expect(favouriteBrowser).toBeEnabled();

    await page.locator("//label[contains(text(),'Chennai')]/preceding-sibling::div").first().click();

    const defaultSelectedAge = page.locator("//div[contains(@class,'ui-state-active')]/parent::div/following-sibling::label").nth(6);
    await expect(defaultSelectedAge).toHaveText("21-40 Years");
    await page.locator("//label[contains(text(),'41-60 Years')]/preceding-sibling::div").click();
    await page.waitForTimeout(5000);
})