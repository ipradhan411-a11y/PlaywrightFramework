import{test,expect,locator} from '@playwright/test'
import fs from 'fs';
test("validate file upload",async({page})=>{
    await page.goto('https://sdetqa.vercel.app/autoplay')
    fs.
    const[download]=await Promise.all(
        [
       page.waitForEvent('download'),
       page.getByRole('button',{name:'Download file'}).click()
    ])
     expect(download.suggestedFilename()).toContain("sample.txt");
})