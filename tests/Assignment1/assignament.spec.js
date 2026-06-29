import {test,chromium, expect} from '@playwright/test';
// import path from 'node:path';

///Test 1


//   1. Amazon – Search History Validation 
// Viewport: 1366 × 768
// Launch Amazon.
// Set viewport.
// Enter "Laptop".
// Press Enter.
// Navigate back.
// Validate search box still contains "Laptop".
// Read search value.
// Assert value equals "Laptop".

////////////////////////////////////////////

// test.use({
//     viewport:{width:1366,height:768
//   }
// })
// test("amazon",async({page})=>{
//   await page.setViewportSize({width: 640,height: 480,
// })
//     await page.goto("https://www.amazon.in/?tag=msndeskabkin-21&ref=pd_sl_8g2yck1fbx_e&adgrpid=1316117075550739&hvadid=82257647677724&hvnetw=o&hvqmt=e&hvbmt=be&hvdev=c&hvlocint=&hvlocphy=116072&hvtargid=kwd-82258246510655:loc-90&hydadcr=14451_2461903&mcid=94da0048b1513895b9dcc63223dbf030");
//     await page.waitForTimeout(3000);
//     await page.locator('[placeholder="Search Amazon.in"]').fill("Laptops");
//     await page.waitForTimeout(3000);
//      let a=await page.locator('[placeholder="Search Amazon.in"]').inputValue();
//      expect(a).toBe("Laptops")
// });
///////////////////////////////////////////////

//      PS C:\Users\admin\OneDrive\Desktop\New folder (2)> npx playwright test tests/locator/assignament.spec.js --headed

// Running 1 test using 1 worker
//   1 passed (15.1s)

// To open last HTML report run:

//   npx playwright show-report

// })


// Test 2
/*

2. Demo WebShop

Set viewport to 1366 x 780
Launch demowebshop application
click on Digital downloads
click on music 2  Having actual price of 10.00
Verify that shopping cart was increased it's count or not
Open the shopping cart
target the quantity input field and change that 1 to 3
Hit Enter button 
 and verify that total price was changed to 30 or not price

 */

 ///////////////////////////////////////////////////////////

// test("demoshop",async({page})=>{
//     await page.setViewportSize({width: 1366,height: 780,});
// await page.goto("https://demowebshop.tricentis.com/");
// await page.locator(`//ul[@class="top-menu"]/li[5]`).click();
// await page.waitForTimeout(3000);
// await page.locator(`(//h2[@class="product-title"])[2]`).click();
// await page.waitForTimeout(3000);
// await page.locator(`(//input[@value="Add to cart"])[1]`).click();
// await page.waitForTimeout(3000);
// let a=await page.locator(`//span[@class="cart-qty"]`).textContent();
// expect(a).toBe("(1)")
// await page.locator(`//span[text()="Shopping cart"]`).click();
// await page.waitForTimeout(3000);
// await page.locator(`//input[@value="1"]`).click();
// await page.keyboard.press("Control+A");
// await page.keyboard.press("Control+x");
// await page.locator(`//input[@value="1"]`).click();
// await page.keyboard.type("3");
// await page.keyboard.press("Enter")
// await page.waitForTimeout(3000);
// let b=await page.locator(`//span[@class="product-subtotal"]`).textContent();
// expect(b).toBe("30.00");
// })

////////////////////////////////////////////////////////////

// PS C:\Users\admin\OneDrive\Desktop\New folder (2)> npx playwright test tests/locator/assignament.spec.js --headed

// Running 1 test using 1 worker
//   1 passed (24.0s)

// To open last HTML report run:

//   npx playwright show-report

///////////////////////////////////////////////////////////

// 3. Blinkit – Search and Clear
// Launch Blinkit.
// Enter "Chocolate".
// Validate value entered.
// Clear textbox.
// Validate textbox empty.
// Enter "Juice".
// Capture value.
// Assert value equals "Juice".

///////////////////////////////////////////////////////////


// test("task3", async ({ page }) => {
//     await page.goto("https://blinkit.com/");
//     await page.waitForTimeout(2000);
//     await page.locator('.btn.location-box.mask-button').click();
//     await page.waitForTimeout(2000);
//     await page.locator('.SearchBar__AnimationWrapper-sc-16lps2d-1.iJnYYS').click();
//     await page.waitForTimeout(2000);
//     const searchBox = page.locator('.SearchBarContainer__Input-sc-hl8pft-3.irVxjq');
//     await page.waitForTimeout(2000);
//     await searchBox.fill("chocolate");
//     await expect(searchBox).toHaveValue("chocolate");
//     await page.waitForTimeout(2000);
//     await searchBox.clear();
//     await page.waitForTimeout(2000);
//     await expect(searchBox).toHaveValue("");
//     await page.waitForTimeout(2000);
//     await searchBox.fill("juice");
//     await page.waitForTimeout(2000);
//     await expect(searchBox).toHaveValue("juice");
// });

 ////////////////////////////////////////////////////////////////

//     PS C:\Users\admin\OneDrive\Desktop\New folder (2)> npx playwright test tests/locator/assignament.spec.js --headed

// Running 1 test using 1 worker
// [chromium] › tests\locator\assignament.spec.js:95:5 › test3

//   1 passed (27.9s)

// To open last HTML report run:

//   npx playwright show-report
// })

///////////////////////////////////////////////////////////

// 4. Blinkit – Keyboard Shortcut Scenario

// Enter "Pancake".
// Press Ctrl+A.
// Press Ctrl+X.
// Verify field empty.
// Press Ctrl+V.
// Verify text restored.
// Take screenshot.
// Assert value equals ButterMilk.
// Hit On Enter
// Add Slurrp Farm Banana Chocochip Pancake Mix to cart
// Add  Hershey's Hazelnut Syrup 
// validate that cart count was increased or not
// print the total cart price

//////////////////////////////////////////////////////

// test("test4",async({page})=>{
//     await page.goto('https://blinkit.com/');
//     await page.locator('[placeholder="search delivery location"]').type("Bangalore Palace");
//     await page.locator('(//div[@class="LocationSearchList__LocationListContainer-sc-93rfr7-0 lcVvPT"])[2]').click();
//     await page.waitForTimeout(3000);
//     await page.locator('[class="SearchBar__AnimationWrapper-sc-16lps2d-1 iJnYYS"]').click()
//     await page.waitForTimeout(3000);
//     await page.locator('[class="SearchBarContainer__Input-sc-hl8pft-3 irVxjq"]').type("Pancake",{delay:200});
//     await page.waitForTimeout(3000);
//     await page.keyboard.press('Control+A');
//     await page.keyboard.press('Control+X');
//     await page.locator('[class="SearchBarContainer__Input-sc-hl8pft-3 irVxjq"]').clear();
//     let a=page.url();
//     let b = page.url("https://blinkit.com/s/");
//     expect(a).toBe(b);
//     await page.keyboard.press('Control+V');
//     await page.waitForTimeout(3000);
//     let c = page.url();
//     let d =page.url("https://blinkit.com/s/?q=Pancake");
//     await page.waitForTimeout(3000);
//     await page.screenshot({path:'screenshot/blinkit${Date.now()}.png'});
//     await  page.keyboard.press("Enter")
//     await page.waitForTimeout(3000);
//     await page.locator(`(//div[@class="tw-rounded-md tw-font-okra tw-flex tw-items-center tw-justify-center tw-flex-col tw-font-semibold tw-overflow-hidden tw-text-300 tw-px-0 tw-gap-0.5 tw-min-w-[66px] tw-min-h-[32px] tw-bg-green-050 tw-border tw-border-base-green tw-text-base-green"])[4]`).click();
//     await page.locator(`(//div[@class="tw-rounded-md tw-font-okra tw-flex tw-items-center tw-justify-center tw-flex-col tw-font-semibold tw-overflow-hidden tw-text-300 tw-px-0 tw-gap-0.5 tw-min-w-[66px] tw-min-h-[32px] tw-bg-green-050 tw-border tw-border-base-green tw-text-base-green"])[5]`).click();
//     let x=await page.locator(`//div[@class="CartButton__Text-sc-1fuy2nj-4 iQAgjV"][1]`).textContent();
//     expect(x).toBe( "2 items");
//     let y=await page.locator(`//div[@class="CartButton__Text-sc-1fuy2nj-4 iQAgjV"][2]`).textContent();
//     console.log(y);
// });

////////////////////////////////////////////////

// // Running 1 test using 1 worker
// // [chromium] › tests\locator\assignament.spec.js:150:5 › test3
// //  ₹305
// //   1 passed (32.8s)

// // To open last HTML report run:

// //   npx playwright show-report

// })

////////////////////////////////////////////////////

// 5. Saucedemo validation
// Launch SauceDemo.
// Leave username empty.
// Leave password empty.
// Click Login.
// Capture error message.
// Verify error displayed.
// Verify message length > 5.
// Assert validation.
// Now Give Correct credentials and Login
//  Click Sauce Labs Fleece Jacket to add to cart using traversing
     
////////////////////////////////////////////////////////

// test("test5",async({page})=>{
//     await page.goto("https://www.saucedemo.com/");
//     await page.waitForTimeout(2000);
//     await page.locator('//input[@placeholder="Username"]');
//     await page.waitForTimeout(2000);
//     await page.keyboard.press("Tab");
//     await page.waitForTimeout(2000);
//     await page.keyboard.press("Tab");
//     await page.locator('[class="submit-button btn_action"]').click();
//     await page.waitForTimeout(2000);
//     await page.locator('//h3[.="Epic sadface: Username is required"]').textContent();
//     await page.waitForTimeout(2000);
//     await expect(await page.locator('//h3[.="Epic sadface: Username is required"]')).toBeVisible();
//     await page.waitForTimeout(2000);
// let varlenght=await page.locator('//h3[.="Epic sadface: Username is required"]').textContent();
// if(varlenght.length>5){
//     console.log("verfy")
// }
// else{
//     console.log("not verified");
// }
// await page.locator('//input[@placeholder="Username"]').fill("standard_user");
// await page.locator('[placeholder="Password"]').fill("secret_sauce")
// await page.waitForTimeout(2000);
// await page.locator('[class="submit-button btn_action"]').click();
// await page.waitForTimeout(2000);
// await page.locator('(//button[@class="btn btn_primary btn_small btn_inventory "])[4]').click();
// await page.waitForTimeout(2000);
// });
////////////////////////////////////////////////////////////////

// Running 1 test using 1 worker
// [chromium] › tests\locator\assignament.spec.js:225:5 › test3
// verfy
//   1 passed (6.9s)

// To open last HTML report run:

//   npx playwright show-report
