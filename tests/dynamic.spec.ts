import {test,expect} from "@playwright/test"
test.describe("validate table", ()=>{
    test.beforeAll("open page url", async({page})=>{
        await page.goto('https://sdetqa.vercel.app/autoplay')
    })

    test("validate page titile", async({page})=>{
       const pagetitle=page.locator("h3",{hasText:'Web Table with CRUD'})
       expect(pagetitle).toBeVisible() 
    })
    test.afterAll("close page", ({page})=>{
        page.close()
    })
    
})
    
