import { test, expect } from "@playwright/test";
const pageurl= "https://sdetqa.vercel.app/autoplay"
test.describe("data entery form", ()=>{
    test.beforeEach(async({page})=>{
    await page.goto(pageurl)
    await expect(page.getByText('AutoPlay')).toBeVisible()   

    })
    test.afterEach(async({page})=>{
        await page.close()
    })
    test('1.Page validation',async({page})=>{
       expect(page.url()).toContain("autoplay");
      expect(await page.title()).toEqual("Web Automation Playground");
      
    })
    test('2.textbox validation', async({page})=>{
        const Fname= page.getByLabel('Full name')
        expect(Fname).toBeEnabled();
        expect(Fname).toBeVisible();
        Fname.fill('Lucky')
        await page.waitForTimeout(3000)
        const email=page.getByLabel('Email')
        expect(email).toBeEnabled()
        expect(email).toBeVisible()
        email.fill('ipradhan411@gmail.com')
        await page.waitForTimeout(3000)
        const phn=page.getByLabel('Phone')
        expect(phn).toBeEnabled()
        expect(phn).toBeVisible()
        phn.fill('9658042002')
        await page.waitForTimeout(2000)
        const add=page.getByLabel('Address');
        expect(add).toBeEnabled()
        expect(add).toBeVisible()
        add.fill('At/po:Chhat\n dist: khurdha\n state:odisha')
        await page.waitForTimeout(3000)
        add.press('Tab')
        const male=page.getByLabel('Male',{exact:true})
        const female=page.getByLabel('Female',{exact:true})
        await expect(male).toBeVisible()
        await expect(male).toBeEnabled()
        await expect(female).toBeVisible()
        await expect(female).toBeEnabled()
        await male.check()
        await expect(male).toBeChecked()
        expect(female).not.toBeUndefined()
        await page.waitForTimeout(3000)
      
    })

})