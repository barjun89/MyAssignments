import{test,expect} from "@playwright/test"

test("Window Hndle in Amaon",async({page,context})=>{

await page.goto("https://www.amazon.in");
await page.getByRole("searchbox",{name:"Search Amazon.in"}).click();
await page.getByRole("searchbox",{name:"Search Amazon.in"}).fill("Mobiles");
await page.locator("#nav-search-submit-button").click();

const homePage = context.waitForEvent("page");
await page.locator("//h2[contains(@aria-label,'Ultramarine')]/span").first().click();
const selectedMobilePage = await homePage;
selectedMobilePage.waitForLoadState();
await expect(selectedMobilePage).toHaveTitle("iPhone 16 5G Mobile Phone with Camera Control");
await selectedMobilePage.locator("//span[@class='nav-a-content' and contains(text(),'Laptops & Accessories')]").click();
const selectedLaptopPage = await homePage;
selectedLaptopPage.waitForLoadState();
await expect(selectedLaptopPage).toHaveTitle("Shop Electronics: Massive 70% Discounts on Top Brands | Amazon.in");
await page.bringToFront();
await page.waitForTimeout(5000);
await page.getByRole("searchbox",{name:"Search Amazon.in"}).click();
await page.getByRole("searchbox",{name:"Search Amazon.in"}).fill("Home appliances");
await page.locator("#nav-search-submit-button").click();
})