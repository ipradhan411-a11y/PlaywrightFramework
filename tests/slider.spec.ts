import{test,expect}from '@playwright/test'
test("validate slider", async({page})=>{
    await page.goto("https://sdetqa.vercel.app/autoplay")
    const slider=page.locator("span.ui-slider-handle.ui-corner-all.ui-state-default"
).first()
    await slider.focus();
    await page.waitForTimeout(3000)
    await page.keyboard.press('Home')
    await page.waitForTimeout(3000)
    await page.keyboard.press('End')
    await page.waitForTimeout(3000)
     for(let i=0;i<$10;i++)
    {
        await page.keyboard.press("ArrowRight");
         await page.waitForTimeout(1000);
    }


})