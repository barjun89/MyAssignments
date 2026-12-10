import {test, chromium} from "@playwright/test"
test("Learn getByPlaceholder",async({page})=>{
    await page.goto("https://www.leafground.com/input.xhtml");
    await page.getByPlaceholder("Your email and tab").fill("arjunkumar@gmail.com");
})