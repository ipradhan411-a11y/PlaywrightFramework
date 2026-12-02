import {test,expect} from "@playwright/test"
test("validate page titile", async({page})=>{
       await page.goto('https://sdetqa.vercel.app/autoplay')   
       const pagetitle=page.locator("h3",{hasText:' Dynamic System Processes Table'})
       expect(pagetitle).toBeVisible()
       const rows=await page.locator("#taskTable tbody tr").all();
       console.log((rows).length);
       for(let row of rows){
        const processname=await row.locator("td").nth(0).innerText();
      //    if(processname==='Chrome'){
      //    const cpu=await row.locator("td",{hasText:'%'}).innerText();
      //    const network= await row.locator("td",{hasText:'Mbps'}).innerText();
      //    console.log("Table CPU",cpu)
      //    console.log("Table Network",network)
      //    const expectedcpu=await page.locator('strong.chrome-cpu').innerText();
      //    const expectednetwork=await page.locator('strong.chrome-network').innerText();
      //    expect(expectedcpu).toBe(cpu) 
      //    expect(expectednetwork).toBe(network)
      //    console.log("Page CPU", expectedcpu)
      //    console.log("Page Network",expectednetwork)
      //    break;
      //  } 
       if(processname==='Firefox'){
        const memory=await row.locator("td").nth(4).innerText()
        await page.waitForTimeout(3000)
        const Disk=await row.locator("td").nth(3).innerText()
        await page.waitForTimeout(3000)
        console.log("Memory",memory)
        console.log("Disk",Disk)
       const expectedmemory=await page.locator('strong.firefox-memory').innerText()
        expect(memory).toBe(expectedmemory)
         console.log(expectedmemory)
       }          
        
       }
       
    })
       

    
