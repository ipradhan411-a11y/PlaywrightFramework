import{test, expect} from "@playwright/test";

test.skip("validate keyboard", async({page})=>{
    await page.goto("https://gotranscript.com/text-compare")
    const textbox=page.locator("textarea[name='text1']");
    await textbox.focus();
    await page.keyboard.insertText('Itishree Pradhan')
    await page.keyboard.press('Control+A')
    await page.keyboard.press('Control+C')
    await page.keyboard.press('Tab')
    await page.keyboard.press('Control+V')
    await page.waitForTimeout(10000);

})
test("google logo", async({page})=>{
    await page.goto("https://www.google.com/")
    const logo=page.locator
    

})
