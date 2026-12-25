import {test} from "@playwright/test"

import path from "path"

test("File DOwnload Using Input Tag",async({page})=>{
    await page.goto("https://leafground.com/file.xhtml");
    await page.locator("//input[@type='file' and contains(@id,'idt89_input')]").setInputFiles(path.join(__dirname,"../../UploadDocumentFile/MultipleWindowHandling.pdf"));
    await page.waitForTimeout(5000);
})