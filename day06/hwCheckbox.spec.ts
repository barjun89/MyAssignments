import{test,expect} from "@playwright/test"
test("CheckBox Validation",async({page})=>{

    await page.goto("https://leafground.com/checkbox.xhtml");
    await page.locator("//span[text()='Basic']//preceding-sibling::div[contains(@class,'ui-chkbox')]").click();
    await page.locator("//span[text()='Ajax']//preceding-sibling::div[contains(@class,'ui-chkbox')]").click();
    await page.locator("//label[text()='Java']//preceding-sibling::div[contains(@class,'ui-chkbox')]").click();
    await page.locator("//label[text()='Javascript']//preceding-sibling::div[contains(@class,'ui-chkbox')]").click();
    await page.locator("//label[text()='C-Sharp']//preceding-sibling::div[contains(@class,'ui-chkbox')]").click();
    await page.locator("//div[contains(@id,'ajaxTriState')]//div[contains(@class,'ui-chkbox')]").click();
    await page.waitForTimeout(5000);
    const triStateCheckboxMessage= page.locator("//div[@class='ui-growl-message']/span").first();
    await expect(triStateCheckboxMessage).toContainText("State has been changed");

    await page.locator(".ui-toggleswitch-slider").click();
    await page.waitForTimeout(5000);
    const toggleSwitchMessage= page.locator("//div[@class='ui-growl-message']/span").last();
    await expect(toggleSwitchMessage).toContainText("Checked");

    const disAbledCheckboxElement = page.locator("//span[text()='Disabled']/preceding-sibling::div[contains(@class,'chkbox')]");
    await expect(disAbledCheckboxElement).toHaveClass("ui-chkbox-box ui-widget ui-corner-all ui-state-default ui-state-disabled ui-state-disabled");

    await page.locator("//ul[contains(@class,'ui-selectcheckboxmenu-multiple-container')]").click();
    await page.locator("//label[text()='Miami']/preceding-sibling::div[contains(@class,'chkbox')]").click();
    await page.locator("//label[text()='London']/preceding-sibling::div[contains(@class,'chkbox')]").click();
    await page.locator("//label[text()='Paris']/preceding-sibling::div[contains(@class,'chkbox')]").click();

})