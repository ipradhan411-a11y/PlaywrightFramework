import{test,expect,page} from '@playwright/test'
test(" validate Doubleclick test", async({page})=>{
    await page.goto("https://sdetqa.vercel.app/autoplay")
    const textbox=page.locator('#field1')
    await page.keyboard.type('iti')
    await textbox.innerText();
    console.log(textbox)
    // await page.waitForTimeout(5000);
    // await expect(textbox).toBeVisible()
    // await expect(textbox).toBeEnabled()
    // page.keyboard.insertText('lucky')
    // const dbbutn=page.getByText('Copy Text')
    // await expect(dbbutn).toBeVisible();   
    // await page.waitForTimeout(5000);
})