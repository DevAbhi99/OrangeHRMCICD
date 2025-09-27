import { test, expect } from '@playwright/test';
import { OrangeControllers } from './src/Controllers/OrangeControllers';
import { credData } from './src/Data/CredData';
import { validData } from './src/Data/validData';

const base_url:string="https://opensource-demo.orangehrmlive.com/web/index.php/auth/login";


credData.forEach(value=>{

test(`Scenario 1 Login functionality ${value.username} and password ${value.password}`,async({page})=>{

const obj=new OrangeControllers(page);

await page.goto(base_url);

await obj.loginScenario(value.username, value.password);

})


})

test('Job titles Scenario', async ({ page }) => {
  await page.goto(base_url);

  const obj=new OrangeControllers(page);

  await obj.loginScenario(validData.username, validData.password);

  await obj.jobTitleScenario();
});


test('Logout Scenario', async({page})=>{

  await page.goto(base_url);

  const obj=new OrangeControllers(page);

  await obj.loginScenario(validData.username, validData.password);

  await obj.logoutScenario();
  

})




