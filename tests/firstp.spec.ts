import {test, expect,Locator} from "@playwright/test";
// test("Practice of getbytext",async({page}) =>
//  {
// await page.goto ("https://sdetqa.vercel.app/pw-locators-practice-app");
// let title:string= await page.title();
//  await expect(page).toHaveTitle("Playwright Locators Demo"); 
//  const text:Locator=page.getByText('You can practice using various Playwright locators on this page.');
//  await expect(text).toContainText("You can practice using various Playwright locators on this page");
//  await expect(page.getByText("Locate elements by their explicit or implicit ARIA roles")).toBeVisible();
//  const head:Locator =page.getByText("Buttons");
// await expect(head).toBeVisible(); 
// const ltext:Locator=page.getByText("This is an important alert message!");
//  await expect(ltext).toBeVisible();
// })
test("practice of getbyrole", async({page})=>{
 await page .goto("https://sdetqa.vercel.app/pw-locators-practice-app");
 let title:string= await page.title()
 console.log(title);
 expect(title).toEqual("Playwright Locators Demo");
 page.getByRole("button",{name:'Primary Action'})
 page.getByRole("button", {name:'Toggle Button'})
 page.getByLabel('Username')
 const usern=page.getByRole('textbox',{name:'username'});
 await expect(usern).toBeVisible();
 await expect(usern).toBeEnabled();
 await usern.fill('Itishree');
  const accept=page.getByRole('checkbox',{name:' Accept terms                '}).click();
  const list=page.getByRole("listitem")
  const hml=list.getByRole('link',{name:'#'}).innerText();
  await page.waitForTimeout(5000)
      






})