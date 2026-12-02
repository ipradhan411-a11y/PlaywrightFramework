import{test} from'@playwright/test'
test.skip("scrennshot validation", async({page})=>{
    await page.goto('https://sdetqa.vercel.app/autoplay')
    await page.screenshot({path:'C:\\Users\\UER\\Desktop\\Playwright\\tests\\PWsc\\viewport.png'})

})
test.skip ("fullpagess", async({page})=>{
    await page.goto('https://sdetqa.vercel.app/autoplay')
    await page.screenshot({path:'C:\\Users\UER\Desktop\\Playwright\\tests\PWsc\\fullpage.png',fullPage:true})

})
test("specific element", async({page})=>{
    await page.goto('https://sdetqa.vercel.app/autoplay')
    await page.screenshot({path:'C:\\Users\UER\Desktop\\Playwright\\tests\PWsc\\specificele.jpeg',fullPage:true,type:'jpeg',quality:70})

})