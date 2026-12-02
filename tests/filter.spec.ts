import {test,expect} from "@playwright/test"
test("validate page titile", async({page})=>{
 await page.goto('https://sdetqa.vercel.app/filters_practice')
 const titletext=page.getByRole("heading",{name:"🧪 Playwright · filter lab"});
 await expect(titletext).toBeVisible()
const product=page.getByRole("listitem").filter({hasText:'Product 1'})
await expect(product).toBeVisible();
const addTocart=page.getByRole("button",{name:'Add to cart'})
await expect(addTocart).toBeVisible();

})