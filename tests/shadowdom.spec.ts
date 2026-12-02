import{test,expect} from '@playwright/test'
test("shadowhost", async({page})=>{
    await page.goto("https://sdetqa.vercel.app/autoplay");
    await page.waitForTimeout(4000)
    const shadowheading=page.locator('h3',{hasText:'Shadow DOM'})
    await shadowheading.scrollIntoViewIfNeeded();
    await page.waitForTimeout(5000)
    await expect(shadowheading).toBeVisible();
     const shadowhost=page.locator('#shadow_host')
    await expect(shadowhost).toBeVisible();
     await expect(shadowhost.getByText('Mobiles')).toBeVisible();
    const nestedshadow=page.locator('#nested_shadow_host');
     await expect(nestedshadow).toBeVisible();
    await expect(nestedshadow.getByText('Laptops')).toBeVisible();
     const blog=page.getByRole('link', { name: 'Blog' }).click()
      await page.waitForTimeout(2000);
      const youtube=nestedshadow.getByRole('link',{name:'Youtube'}).click()
      await page.waitForTimeout(2000);
    
   
})