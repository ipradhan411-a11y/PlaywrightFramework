import {test, expect } from "@playwright/test";
test("automate static table",async({page})=>{
   await page.goto('https://sdetqa.vercel.app/autoplay')
   const table= page.locator('table').first();
   const tableh=table.locator("thead th")
   const rows=table.locator("tbody tr")
   console.log(await tableh.count())
   console.log(await rows.count())
   console.log(await tableh.allInnerTexts())
   console.log(await rows.allInnerTexts())
   //console.log(await rows.nth(1).allInnerTexts())
   const trow=rows.nth(0).locator("td")
   console.log(await trow.allInnerTexts())
   for(let i=0; i< await tableh.count(); i++){
     const cellvalue=await rows.nth(i).locator("td").allInnerTexts()
     console.log(cellvalue)
    }
   const 
})
