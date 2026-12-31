enum BrowserType {
    Chrome="CHROME",
    Firefox ="FIREFOX"
}
function launchBrowser(browser:BrowserType):void{
console.log(`The launch of browser ${browser}`);
}

launchBrowser(BrowserType.Chrome)