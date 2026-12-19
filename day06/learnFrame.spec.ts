import {test} from "@playwright/test"
test("learn Frames",async({page})=>{

await page.goto("https://www.leafground.com/frame.xhtml");

const frameReference = page.frameLocator("[src='default.xhtml']");
frameReference.getByRole("button",{name:"Click Me"}).click();
}
)