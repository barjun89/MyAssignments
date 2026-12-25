import {test, chromium} from "@playwright/test"
test("Create Lead",async({page})=>{

    await page.goto("http://leaftaps.com/opentaps/control/main");
    await page.getByRole("textbox",{name:"Username"}).fill("Demosalesmanager");
    await page.getByLabel("Password").fill("crmsfa");
    await page.getByRole("button",{name:"Login"}).click();

    await page.context().storageState({path:"JSON/leaftapLogin.json"});

})