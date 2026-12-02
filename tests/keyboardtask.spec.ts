import{test,expect} from '@playwright/test';
test("validate keyboard", async({page})=>{
    //await page.goto("https://sdetqa.vercel.app/autoplay");
    //const textarea=page.locator('input[id="name"]');
    //await expect(textarea).toBeVisible();
    await page.goto('https://www.saucedemo.com/')
    const textarea=page.locator('input[id="user-name"]');
    textarea.focus();
    await page.keyboard.type('itishree')
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Control+C')
    await page.keyboard.press('Tab')
    await page.keyboard.press('Control+V')
    await page.waitForTimeout(10000);


 })