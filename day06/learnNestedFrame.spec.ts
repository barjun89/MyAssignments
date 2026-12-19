import {test} from "@playwright/test"
test("learn Frames",async({page})=>{

await page.goto("https://www.leafground.com/frame.xhtml");

//const outerFrame = page.frameLocator("[src='page.xhtml']");
//const innerFrame = outerFrame.frameLocator("[src='framebutton.xhtml']");
//await innerFrame.getByRole("button",{name:"Click Me"}).click();
//await page.waitForTimeout(5000);

const frameRefrence = page.frameLocator("[src='page.xhtml']").frameLocator("[src='framebutton.xhtml']");
await frameRefrence.getByRole("button",{name:"Click Me"}).click();
await page.waitForTimeout(5000);

}
)