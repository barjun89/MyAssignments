import {test, chromium} from "@playwright/test"
test("Create Lead",async({page})=>{

    await page.goto("http://leaftaps.com/opentaps/control/main");
    await page.getByRole("textbox",{name:"Username"}).fill("Demosalesmanager");
    await page.getByLabel("Password").fill("crmsfa");
    await page.getByRole("button",{name:"Login"}).click();
    await page.getByText("CRM/SFA",{exact:true}).click();
    await page.waitForTimeout(5000);
    await page.getByText("Leads",{exact:true}).click();
    await page.getByRole("link",{name:"Create Lead"}).click();
    await page.waitForTimeout(5000);
})