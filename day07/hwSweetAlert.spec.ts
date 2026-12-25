import{test,expect} from "@playwright/test"
test("Sweet alert/Non Modal Alert",async({page})=>{

    await page.goto("https://leafground.com/alert.xhtml");

    // Sweet Alert (Simple Dialog)
    await page.locator("//h5[contains(text(),'Sweet Alert (Simple Dialog)')]/following-sibling::button").click();
    const sweetAlertSimpleDialogElement= page.locator("//div[contains(@class,'ui-draggable-handle')]/span[contains(@id,'idt96_title')]");
    await expect(sweetAlertSimpleDialogElement).toHaveText("Dialog");
    const sweetAlertSimpleDialogMessageElement= page.locator("//div[contains(@id,'idt96_content')]/p");
    await expect(sweetAlertSimpleDialogMessageElement).toHaveText("You have clicked and open a dialog that can be inspectable.");
    await page.locator("//button[contains(@id,'idt98')]/span[contains(@class,'ui-button-text')]").click();

    //Sweet Modal Dialog
    await page.locator("//h5[contains(text(),'Sweet Modal Dialog')]/following-sibling::button").click();
    const sweetModalDialogElement= page.locator("//div[contains(@class,'ui-draggable-handle')]/span[contains(@id,'idt101_title')]");
    await expect(sweetModalDialogElement).toHaveText("Modal Dialog (Sweet Alert)");
    const sweetAlertModalDialogMessageElement= page.locator("//div[contains(@id,'idt101_content')]/p");
    await expect(sweetAlertModalDialogMessageElement).toHaveText("Unless you close this, you cannot interact with other element. But am inspectable !");
    const sweetAlertModalDialogElement= page.locator("//div[contains(@id,'idt101_content')]//following-sibling::div[contains(@class,'ui-resizable-n')]").first();
    await expect(sweetAlertModalDialogElement).toBeVisible();
    await page.getByRole("button",{name:"Close"}).click();
    await page.locator("//span[text()='Modal Dialog (Sweet Alert)']/following-sibling::a").click();

    //Sweet Alert (Confirmation)
     await page.locator("//h5[contains(text(),'Sweet Alert (Confirmation)')]/following-sibling::button").click();
     const sweetAlertConfirmationElement= page.locator("//div[contains(@class,'ui-dialog-titlebar')]/span[contains(@id,'idt107_title')]");
     await expect(sweetAlertConfirmationElement).toHaveText("Confirmation");
     const sweetAlertConfirmationMessageElement= page.locator("//div[contains(@id,'idt107_content')]/span/following-sibling::span[contains(@class,'ui-confirm-dialog-message')]");
     await expect(sweetAlertConfirmationMessageElement).toHaveText("Are you sure you want to proceed?");
     await page.locator("//button[contains(@id,'idt109')]/span[contains(@class,'ui-button-text') and text()='No']").click();
     await page.waitForTimeout(2000);
     await page.locator("//h5[contains(text(),'Sweet Alert (Confirmation)')]/following-sibling::button").click();
     await page.locator("//button[contains(@id,'idt108')]/span[contains(@class,'ui-button-text') and text()='Yes']").click();
    
    //Minimize and Maximize
    await page.waitForTimeout(5000);
    await page.locator("//h5[contains(text(),'Minimize and Maximize')]/following-sibling::button").click();
    const minAndMaxElement= page.locator("//div[contains(@class,'ui-dialog-titlebar')]/span[contains(@id,'idt112_title')]");
    await expect(minAndMaxElement).toHaveText("Min and Max");
    const minAndMaxMessageElement= page.locator("//div[contains(@id,'idt112_content')]/p");
    await expect(minAndMaxMessageElement).toHaveText("I am Sweet Alert and can be maximized or minimized. By the way, am not a new window.");
    await page.locator("//span[contains(@class,'ui-icon-minus')]").click();
    await page.locator("//span[contains(@class,'ui-icon-plus')]").click();
    await page.locator("//span[contains(@class,'ui-icon-extlink')]").click();
    await page.locator("//span[contains(@class,'ui-icon-newwin')]").click();
    await page.getByRole("button",{name:"Close"}).click();
})



