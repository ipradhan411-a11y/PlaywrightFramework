import{test,expect, Locator}from '@playwright/test'
test("validate togglebutton", async({page})=>{
    await page.goto('https://sdetqa.vercel.app/autoplay')
    const togglebtn=page.locator('#toggleBtn')
    const originalToggleButtonText= await togglebtn.innerText()
    console.log(originalToggleButtonText)
    togglebtn.click()
    await page.waitForTimeout(1000)
    togglebtn.click()
   const toggleButtonText= await togglebtn.innerText();
     console.log(toggleButtonText)
    await page.waitForTimeout(10000)
})

  //const toggleButton = page.locator("#toggleBtn");
//     const originalToggleButtonText = await toggleButton.innerText();
//     console.log(originalToggleButtonText);
//     await toggleButton.click();
//      await page.waitForTimeout(1000);
//     await toggleButton.click();
//     await page.waitForTimeout(3000);
//     const toggleButtonText = await toggleButton.innerText();
//     console.log(toggleButtonText);
//     expect (toggleButtonText).not.toBe(originalToggleButtonText);
//     await page.waitForTimeout(5000);
// })
