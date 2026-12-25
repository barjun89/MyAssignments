import {test,expect} from "@playwright/test";
import path from "path";

test("File Upload and Download",async({page})=>{
    await page.goto("https://www.leafground.com/file.xhtml");

    // Basic Upload 
    await page.locator("//input[contains(@id,'j_idt89_input')]").setInputFiles(path.join(__dirname,"..//../UploadDocumentFile/xpath.txt"));
    const fileNameElement =  page.locator(".ui-fileupload-filename")
    const fileNameWithExtension = await fileNameElement.innerText();
    const fileNameSplit = fileNameWithExtension.split(" ");
    console.log(fileNameSplit[0]);
    await expect(fileNameElement).toContainText(fileNameSplit[0]);


    //Basic Download

    const fileDownLoaderRef = page.waitForEvent("download");
    await page.getByText("Download",{exact:true}).click();
    const downLoader1 = await fileDownLoaderRef;
    await downLoader1.saveAs(path.join(__dirname,"../../DownLoadedFile/Logo.png")); // TO Save File with User Defined Name
    await downLoader1.saveAs(path.join(__dirname,`../../DownLoadedFile/${downLoader1.suggestedFilename()}`)); // TO Save File with Application Defined Name

    // Advance Upload 
    
    await page.locator("//input[contains(@id,'idt98_input')]").setInputFiles(path.join(__dirname,"../../UploadDocumentFile/MultipleWindowHandling.pdf"));
    const failedUploadElement = page.locator("//span[text()='Invalid file type']/parent::li");
    await expect(failedUploadElement).toContainText("Invalid file");

    await page.locator("//input[contains(@id,'idt98_input')]").setInputFiles(path.join(__dirname,"../../DownLoadedFile/Logo.png"));
    await page.locator("//span[text()='Upload']").click();
    const sucessfulUploadElement = page.locator(".ui-growl-message");
    await expect(sucessfulUploadElement).toContainText("Successful");
    
    await page.locator("//input[contains(@id,'idt98_input')]").setInputFiles(path.join(__dirname,"../../DownLoadedFile/TestLeaf Logo.png"));
    await page.locator("//span[text()='Cancel']").click();
})