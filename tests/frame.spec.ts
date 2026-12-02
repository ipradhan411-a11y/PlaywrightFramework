import{test, expect}from '@playwright/test'
test("validate crame", async({page})=>{
    page.goto("https://ui.vision/demo/webtest/frames/")
   const frame1= await page.locator( {url:'https://ui.vision/demo/webtest/frames/frame_1'});
   const text= await frame1.locator("input[name='mytext1']")
})