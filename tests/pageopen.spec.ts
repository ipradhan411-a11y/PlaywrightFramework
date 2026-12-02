import { test,expect } from "@playwright/test";
test("open flipcart", async({page})=>{
    await page.goto("https://www.flipkart.com/");
    //page.waitForTimeout(5000);
    await page.close();
})
test("open sdat page", async({page})=>{
    await page.goto("https://lms.stadsolution.com/login")
})

