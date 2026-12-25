import{test,expect} from "@playwright/test"
test("Learn WindowHandle", async({page,context})=>{

    await page.goto("https://www.leafground.com/window.xhtml");
    const newpage = context.waitForEvent("page"); 
    await page.locator("//button/span[text()='Open']").click();

    const page1 = await newpage;
    await page1.waitForLoadState();
    console.log(await page1.title());
    await expect(page1).toHaveTitle("Dashboard");
    await page1.getByRole("textbox",{name:"E-mail Address"}).fill("arjunkumarkok@gmail.com");
    
    // Control alone Going to parent page but not Switching the page
    await page.locator("//span[text()='Open Multiple']").click();
    
    const page2 = await newpage;
    page2.waitForLoadState();
    console.log(await page2.title());
    await expect(page1).toHaveTitle("Dashboard");
    //await expect(page2).toHaveTitle("Web Table");
    
    await page.waitForTimeout(5000);
    // Both Control and Switching to the parent page
    await page.bringToFront();
    await expect(page).toHaveTitle("Window");
})