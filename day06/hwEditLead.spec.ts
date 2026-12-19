import {expect, test} from "@playwright/test"
test("Edit Lead",async({page})=>{

await page.goto("http://leaftaps.com/opentaps/control/main");
    await page.getByRole("textbox",{name:"Username"}).fill("Demosalesmanager");
    await page.getByLabel("Password").fill("crmsfa");
    await page.getByRole("button",{name:"Login"}).click();
    await page.getByText("CRM/SFA",{exact:true}).click();
    await page.getByText("Leads",{exact:true}).click();
    await page.getByRole("link",{name:"Find Leads"}).click();
    await page.getByRole("textbox",{name:"First name:"}).fill("Arjun kumar");
    await page.getByRole("button",{name:"Find Leads"}).click();
    await page.locator("//div[contains(@class,'firstName')]/a[contains(text(),'Arjun Kumar')]").first().click();
    const viewLeadHeading = page.locator("#sectionHeaderTitle_leads");
    

    // Editing Fields
    await expect(viewLeadHeading).toHaveText("View Lead");
    await page.locator("//a[text()='Edit']").click();
    const editLeadHeading = page.locator("#sectionHeaderTitle_leads");
    await expect(editLeadHeading).toHaveText("Edit Lead");
    await page.locator("#updateLeadForm_companyName").fill("TestleafCompany_Updated");
    await page.locator("#updateLeadForm_firstName").fill("Arjun Kumar");
    await page.locator("#updateLeadForm_lastName").fill("Automation");
    await page.locator("#updateLeadForm_industryEnumId").selectOption({value:"IND_SOFTWARE"});
    await page.locator("#addDataSourceForm_dataSourceId").selectOption({value:"LEAD_PARTNER"});
    await page.locator("//*[@id='addDataSourceForm']//input[@value='Add']").click(); // //select[@id='addDataSourceForm_dataSourceId']/ancestor::tr/following-sibling::tr/td[contains(@id,'ext')]/input[@value='Add']
    await page.locator("//input[@name ='submitButton' and @value='Update']").click();

    // Editing Email Addess
    await expect(viewLeadHeading).toHaveText("View Lead");
    await page.locator("//a[contains(text(),'arjunkumar@gmail.com')]//ancestor::td//following-sibling::td/form[contains(@name,'deleteContact')]/following-sibling::a").first().click();
    await page.waitForTimeout(2000);
    await page.locator("#emailAddress").fill("arjunkumar_updated@gmail.com");
    await page.getByRole("link",{name:"Save"}).click();

    // Editing Phone Number
    await expect(viewLeadHeading).toHaveText("View Lead");
    await page.locator("//div[contains(text(),'9597039629')]//ancestor::td//following-sibling::td/form[contains(@name,'deleteContact')]/following-sibling::a").first().click();
    await page.locator("//input[@name='countryCode']").fill("91");
    await page.locator("//input[@name='contactNumber']").fill("9597095970");
    await page.getByRole("link",{name:"Save"}).click();

    await expect(viewLeadHeading).toHaveText("View Lead");
    const updatedCompanyNameElement= page.locator("#viewLead_companyName_sp");
    const updatedCompanyName = await updatedCompanyNameElement.textContent();
    console.log(`Updated Company Name: ${updatedCompanyName}`);
    if(updatedCompanyName!==null)
    {
        let finalupdatedCompanyName =  updatedCompanyName.split("(");
        
        console.log(`FinalCompany: ${finalupdatedCompanyName[0]}`);
    } 
    await page.waitForTimeout(5000);
    await expect(updatedCompanyNameElement).toContainText("TestleafCompany_Updated");

    const updatedFirstNameElement= page.locator("#viewLead_firstName_sp");
    const updatedFirstName = await updatedFirstNameElement.textContent();
    console.log(`Updated First Name: ${updatedFirstName}`);
    if(updatedFirstName!==null)
    {
        let finalupdatedFirstName =  updatedFirstName.split("(");
        
        console.log(`FinalCompany: ${finalupdatedFirstName[0]}`);
    } 
    await page.waitForTimeout(5000);
    await expect(updatedFirstNameElement).toContainText("Arjun Kumar");

    const updatedLastNameElement= page.locator("#viewLead_lastName_sp");
    const updatedLastName = await updatedLastNameElement.textContent();
    console.log(`Updated Last Name: ${updatedLastName}`);
    if(updatedLastName!==null)
    {
        let finalupdatedLastName =  updatedLastName.split("(");
        
        console.log(`FinalCompany: ${finalupdatedLastName[0]}`);
    } 
    await expect(updatedLastNameElement).toContainText("Automation");
    const updatedIndustryElement= page.locator("#viewLead_industryEnumId_sp");
    await expect(updatedIndustryElement).toContainText("Software");
    const updatedDataSourceElement= page.locator("#viewLead_dataSources_sp");
    await expect(updatedDataSourceElement).toContainText("Partner");
    const updatedPhoneNumberElement= page.locator("//div[@class='tabletext']/b[contains(text(),'Phone Number')]/ancestor::td/following-sibling::td/div");
    await expect(updatedPhoneNumberElement).toContainText("91 95970");
    const emailElement= page.locator("//div[@class='tabletext']/b[contains(text(),'Email Address')]/ancestor::td/following-sibling::td/div");
    await expect(emailElement).toContainText("arjunkumar_updated@gmail.com");

})