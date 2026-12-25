import {test,expect} from "@playwright/test";

import accountData from "../../DataFolder/accountData.json";

import fs from "fs";
import {parse} from "csv-parse/sync"
import { title } from "process";

const csvData= fs.readFileSync("DataFolder/accountContactInformation.csv","utf-8");
const csvRecord:any = parse(csvData,{columns:true,skip_empty_lines:true});

for(let i=0;i<accountData.length;i++)
{
    test(`Account creation with data from Json and CSV File ${i+1}`,async({page})=>{

    page.goto("https://leaftaps.com/opentaps/control/login");
    await page.getByRole("textbox",{name:"Username"}).fill("Demosalesmanager");
    await page.getByLabel("Password").fill("crmsfa");
    await page.getByRole("button",{name:"Login"}).click();
    await page.getByText("CRM/SFA",{exact:true}).click();
    await page.getByText("Accounts",{exact:true}).click();
    await expect(page).toHaveTitle("Accounts | opentaps CRM");
    await page.getByRole("link",{name:"Create Account"}).click();
    await expect(page).toHaveTitle("Create Account | opentaps CRM");
    await page.locator("#accountName").fill(accountData[i].accountName); //pressSequentially,
    await page.locator("#groupNameLocal").fill(accountData[i].localName);
    await page.locator("#annualRevenue").fill(accountData[i].annualRevenue);
    await page.locator("//select[@name='industryEnumId']").selectOption({value:accountData[i].industry});
    await page.locator("//select[@name='ownershipEnumId']").selectOption({label:accountData[i].ownership});


    await page.locator("#primaryPhoneNumber").fill(csvRecord[i].phoneNumber);
    await page.locator("#primaryEmail").fill(csvRecord[i].emailAddress);
    await page.locator("#primaryPhoneAskForName").fill(csvRecord[i].emergencyContact);

    await page.locator("//input[@value='Create Account']").click();


})
}
