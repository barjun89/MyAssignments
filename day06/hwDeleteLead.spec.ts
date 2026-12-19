import {expect, test} from "@playwright/test"
test("Delete Lead",async({page})=>{

await page.goto("http://leaftaps.com/opentaps/control/main");
    await page.getByRole("textbox",{name:"Username"}).fill("Demosalesmanager");
    await page.getByLabel("Password").fill("crmsfa");
    await page.getByRole("button",{name:"Login"}).click();
    await page.getByText("CRM/SFA",{exact:true}).click();
    await page.getByText("Leads",{exact:true}).click();
    await page.getByRole("link",{name:"Find Leads"}).click();
    await page.getByRole("textbox",{name:"First name:"}).fill("Arjun kumar");
    await page.getByRole("button",{name:"Find Leads"}).click();
    await page.locator("//div[contains(@class,'firstName')]/a[contains(text(),'Arjun Kumar')]").last().click();
    const viewLeadHeading = page.locator("#sectionHeaderTitle_leads");
    await expect(viewLeadHeading).toHaveText("View Lead");
    await page.locator("//a[text()='Delete']").click();
    const deleteLeadHeading = page.locator("#sectionHeaderTitle_leads");
    await expect(deleteLeadHeading).toHaveText("My Leads");
    await page.getByRole("link",{name:"Find Leads"}).click();
    await page.getByRole("textbox",{name:"First name:"}).fill("Arjun kumar");
    await page.getByRole("button",{name:"Find Leads"}).click();
    const recordscount= page.locator("//div[contains(@class,'paging-info')]");
    await expect(recordscount).toHaveText("No records to display");

})