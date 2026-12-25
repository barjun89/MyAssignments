import {test, chromium} from "@playwright/test";
import Login from "../../DataFolder/loginData.json"

for(let i=0;i<Login.length;i++)
{
    test(`Create Lead ${i+1}`,async({page})=>{

        await page.goto(Login[i].url);
        await page.getByRole("textbox",{name:"Username"}).fill(Login[i].userName);
        await page.getByLabel("Password").fill(Login[i].password);
        await page.getByRole("button",{name:"Login"}).click();
        await page.getByText("CRM/SFA",{exact:true}).click();
        await page.getByText("Leads",{exact:true}).click();
        await page.getByRole("link",{name:"Create Lead"}).click();
        
        // Css Selector
        await page.locator(".inputBox").first().fill("TestleafCompany"); ////css selector class using first method
        await page.locator("[name='firstName']").fill("Arjun"); //css selector attribute
        await page.locator(".inputBox").nth(3).fill("kumar"); //css selector class using nth method
        await page.locator("#createLeadForm_description").fill("Company is an IT based Company"); // css selector id

        // Dropdown with select tag

        await page.locator("#createLeadForm_dataSourceId").selectOption({value:"LEAD_COLDCALL"});
        //await page.locator("#createLeadForm_dataSourceId").selectOption({label:"Cold Call"});
        //await page.locator("#createLeadForm_dataSourceId").selectOption({index:1});

        await page.locator("#createLeadForm_marketingCampaignId").selectOption({value:"9002"});
        //await page.locator("#createLeadForm_marketingCampaignId").selectOption({label:"Affiliate Sites"});
        //await page.locator("#createLeadForm_marketingCampaignId").selectOption({index:1});

        //await page.locator("#createLeadForm_industryEnumId").selectOption({value:"IND_AEROSPACE"});
        await page.locator("#createLeadForm_industryEnumId").selectOption({label:"Aerospace"});
        //await page.locator("#createLeadForm_industryEnumId").selectOption({index:1});
        
        //await page.locator("#createLeadForm_ownershipEnumId").selectOption({value:"OWN_PROPRIETOR"});
    // await page.locator("#createLeadForm_ownershipEnumId").selectOption({label:"Sole Proprietorship"});
        await page.locator("#createLeadForm_ownershipEnumId").selectOption({index:1});

        //xpath
        await page.locator("//tr//input[@name='generalProfTitle']").fill("Title is Engineer"); // Grandparent -> grand child
        await page.locator("//textarea[@id='createLeadForm_importantNote']").fill("Learning and spreading is the MOTO"); // Attribute Based
        // Advanced xpath : child -> parent then Sibling then from parent to child
        await page .locator("//span[text()='Phone Number']/parent::td/following-sibling::td/input").fill("9597039629");
        await page.locator("//input[contains(@id,'primaryEmail')]").fill("arjunkumar@gmail.com");

        // CSS Selecor
        await page.locator(".smallSubmit").click(); // Css Selector Class Method
        //await page.waitForTimeout(5000);
    });
}
