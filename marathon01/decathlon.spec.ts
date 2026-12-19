import {test,expect} from "@playwright/test";
test("Purchase Shoe in Decathlon",async({page})=>{

await page.goto("https://www.decathlon.in/");
await expect(page).toHaveTitle("Buy Sporting Goods, Sportswear and Equipments | Download App");
await page.locator("[enterkeyhint='search']").click();
await page.locator("[enterkeyhint='search']").fill("shoes");
await page.locator("//span[contains(text(),'For Men')]/parent::div").click();
await page.waitForTimeout(5000);
await expect(page).toHaveTitle("Decathlon Sports India");
await page.locator("//span[text()='Sport']/parent::button/parent::div").click();
//await page.getByRole("button",{name:"Sport"}).click();
await page.locator("//span[text()='Running']/parent::label").click();
await page.locator("//span[text()='Gender']/parent::button/parent::div").click();
//await page.getByRole(""button",{name:"Gender"}").click();
await page.locator("//span[text()='Men']/parent::label").click();
await page.locator("//div[@class='relative']/button").click();
await page.locator("//span[contains(text(),'Highest discount')]").click();
await page.locator("//img[contains(@alt,'Men Running Superior Grip Cushion Shoes, Jogflow 100 - Steel Blue')]").click();
await expect(page).toHaveTitle("Men Running Superior Grip Cushion Shoes, Jogflow 100 - Steel Blue");
await page.locator("//button[contains(@aria-label,'10.5')]/span").first().click();
await page.getByRole("button",{name:"Add to cart"}).click();
const verificationTextElement = page.locator("//h3[contains(text(),'added to cart')]");
await expect(verificationTextElement).toContainText("Product(s) added to cart");
await page.waitForTimeout(5000);

})
