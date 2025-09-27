import {expect, Page} from  '@playwright/test';
import { OrangePages } from '../Pages/OrangePages';


export class OrangeControllers{

readonly page:Page;

constructor(page:Page){
    this.page=page;
}




async loginScenario(username:string, password:string){

    const obj=new OrangePages(this.page);

    await obj.usernameFill(username);

    await obj.passwordFill(password);

    await obj.loginBtnClick();
    
}


async jobTitleScenario(){

    const obj=new OrangePages(this.page);

    await obj.adminTabClick();

    await obj.jobTabClick();

    await obj.jobTitlesClick();

     await this.page.evaluate(() => {
  window.scrollBy(0, 200); 
});

await this.page.screenshot({ path: 'screenshots/Jobtitles.png', fullPage: true });

}


async logoutScenario(){

    const obj=new OrangePages(this.page);

    await obj.profileTabClick();

    await obj.logoutBtnClick();

    await this.page.screenshot({ path: 'screenshots/Login.png', fullPage: true });

}


}