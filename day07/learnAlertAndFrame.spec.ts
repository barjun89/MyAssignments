import{test,expect} from "@playwright/test"
test("Alert and Framework Learning", async({page})=>{

    await page.goto("https://www.w3schools.com/js/tryit.asp?filename=tryjs_confirm");
    await page.on("dialog",async(dialogAlert)=>{

        if(dialogAlert.type()==="alert")
        {
            console.log(`Simple Alert Message is :${dialogAlert.message()}`);
            dialogAlert.accept();
        }
        else if(dialogAlert.type()==="confirm")
        {
            console.log(`Confirmation Alert Message is :${dialogAlert.message()}`);
            dialogAlert.dismiss();
        }
        else if(dialogAlert.type()==="prompt")
        {
            console.log(`The message in Prompt alert is : ${dialogAlert.defaultValue()}`);
            console.log(`Prompt Alert Message is :${dialogAlert.message()}`);
            dialogAlert.accept("This is arjun");
        }
    })
    const outerFrame = page.frameLocator("#iframeResult");
    outerFrame.getByRole("button",{name:"Try it"}).click();
    
    const textElement = outerFrame.locator("//p[@id='demo']");
    await expect(textElement).toContainText("You pressed Cancel!");
})