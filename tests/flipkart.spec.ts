import {test, expect} from '@playwright/test'
test("flipkartlogin and popup close", async({page})=>{
    await page.goto('https://www.flipkart.com')
    await page.waitForTimeout(3000)
    const popup=page.getByText('✕',{exact:true});
    await page.waitForTimeout(3000)
    if (await(popup).isVisible()){
    popup.click()
    }
    await page.waitForTimeout(3000)
    const searchbox=page.locator("//input[@name='q']").first();
    //const searchbox=page.getByPlaceholder('Search for Products, Brands and More')
    await searchbox.fill("smart")
     await page.waitForTimeout(3000)
    const option= page.locator("ul>li")
    console.log(await option.count())
    //expect(await option.count()).toBeGreaterThan(0)
    //await page.waitForTimeout(3000)
  
})