import{test,expect} from "@playwright/test"

test("validate page titile", async({page})=>{
 await page.goto('https://sdetqa.vercel.app/autoplay')
 const startdate=page.locator('#start-date');
 const enddate=page.locator('#end-date')
 await startdate.fill("2026-10-13")
 await page.waitForTimeout(2000)
 await enddate.fill("2026-10-15")
  await page.waitForTimeout(2000)
  const submit=page.locator("//button[@class='btn btn-primary']").nth(1)
   await submit.click();
await page.waitForTimeout(5000)
 const msg= await page.locator(".result").innerHTML();
 console.log(msg);
  await page.waitForTimeout(5000);
  
})