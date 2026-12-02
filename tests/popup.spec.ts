import {test, expect} from '@playwright/test';
test("validate popup window", async({page})=>{
    await page.goto("https://qaautomationlabs.com/testing/window-popup-modal.php")
      const popupbtn=page.getByRole('button',{name:'Success Modal Popup'})
    await expect(popupbtn).toBeVisible();
    await expect(popupbtn).toBeEnabled();
    popupbtn.click();
    await page.waitForTimeout(5000)
    //const pagehead=page.locator('h4.modal-title').textContent();  
   const clsbtn= page.locator('button',{hasText:'Close')
   //expect(clsbtn).toBeVisible()
   clsbtn.click();

    

})
