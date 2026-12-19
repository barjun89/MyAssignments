import {test,expect} from "@playwright/test"
test("Book PVR Ticket",async({page})=>{

await page.goto("https://www.pvrcinemas.com",{waitUntil:"load"});
//await page.locator("//span[@class='cities-placed']").click();
//await page.getByRole("combobox",{name:"Cities"}).fill("Madurai");
//await page.locator("//li[text()='Madurai']").click();

await page.locator("//div[@class='date-show']/span[text()='Cinema']").click();
await page.locator("//span[contains(text(),'Select Cinema')]").click();
await page.locator("//ul[@class='p-dropdown-items']/li/span[contains(text(),'PVR Brookefields')]").click();
await page.locator("//span[contains(text(),'Select Date')]").click();
await page.locator("//ul[@class='p-dropdown-items']//span[contains(text(),'Tomorrow')]").click();
await page.locator("//span[contains(text(),'Select Movie')]").click();
await page.locator("//li[@class='p-dropdown-item']/span[text()='AVENGERS: DOOMSDAY']").click();
await page.locator("//span[contains(text(),'Select Timing')]").click();
await page.locator("//li[@class='p-dropdown-item']/span/span[text()='09:35 AM']").click();
await page.getByRole("button",{name:"Submit"}).click();
const term = page.getByRole("heading",{name:"Terms & Conditions"});
await expect(term).toHaveText("Terms & Conditions");
await page.getByRole("button",{name:"Accept"}).click();
await page.locator("//span[contains(@id,'M:15')]").click();
await page.locator("//span[contains(@id,'M:19')]").click();
await page.getByRole("button",{name:"Proceed"}).click();
const ordersnackheading = page.locator("//p[contains(text(),'Order Snacks')]");
await expect(ordersnackheading).toBeVisible();
const ticketamt = page.locator("//div[@class='all-grand']//h6[text()='Grand Total']/following-sibling::h6//span");
const total = await ticketamt.textContent();
console.log(total);
await expect(ticketamt).toHaveText("634.00");
})