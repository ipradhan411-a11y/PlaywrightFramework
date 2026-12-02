import{test, expect} from '@playwright/test'
test("validate pagination", async({page})=>{
    await page.goto("https://datatables.net/examples/core/basic_init/zero_configuration.html")
    const pagetitle=page.getByRole('link',{name:'DataTables logo'})
    await expect(pagetitle).toBeVisible();
    const table=page.locator('#example')
    await page.waitForTimeout(3000)
})