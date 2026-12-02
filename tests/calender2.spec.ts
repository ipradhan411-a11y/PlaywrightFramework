import{test,expect} from "@playwright/test"
test("validate page titile", async({page})=>{
 await page.goto('https://sdetqa.vercel.app/autoplay')
 const datepicker=page.locator('#datepicker2')
 datepicker.click();
 await page.waitForTimeout(2000)
 const calenderT=page.locator('.ui-datepicker-header ui-widget-header')
 const th=calenderT.locator("td");
 const date=7
 if(date==7){
    th.click()

 }
 await page.waitForTimeout(2000)

})