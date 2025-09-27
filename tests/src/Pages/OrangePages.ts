import {expect, Page, Locator} from  '@playwright/test';
import { OrangeLocators } from '../Locators/OrangeLocators';


export class OrangePages{


  readonly page:Page;
  readonly usernameInput:Locator;
  readonly passwordInput:Locator;
  readonly loginBtn:Locator;
  readonly adminTab:Locator;
  readonly jobTab:Locator;
  readonly jobTitiles:Locator;
  readonly profiletab:Locator;
  readonly logoutBtn:Locator;

    constructor(page:Page){
       this.page=page;
       this.usernameInput=this.page.locator(OrangeLocators.USERNAME_INPUT);
       this.passwordInput=this.page.locator(OrangeLocators.PASSWORD_INPUT);
       this.loginBtn=this.page.locator(OrangeLocators.LOGIN_BUTTON);
       this.adminTab=this.page.locator(OrangeLocators.ADMIN_MENU);
       this.jobTab=this.page.locator(OrangeLocators.JOB_DROPDOWN);
       this.jobTitiles=this.page.locator(OrangeLocators.JOB_TITLES_OPTION);
       this.profiletab=this.page.locator(OrangeLocators.PROFILE_MENU);
       this.logoutBtn=this.page.locator(OrangeLocators.LOGOUT_OPTION);
    }

    async usernameFill(username:string){
      
        await this.usernameInput.fill(username);
    }

    async passwordFill(password:string){
      
        await this.passwordInput.fill(password);
    }

    async loginBtnClick(){
        await this.loginBtn.click();
    }

    async adminTabClick(){
        await this.adminTab.click();
    }

    async jobTabClick(){

        await this.jobTab.click();
    }

    async jobTitlesClick(){
        await this.jobTitiles.click();
    }

    async profileTabClick(){
        await this.profiletab.click();
    }

    async logoutBtnClick(){
        await this.logoutBtn.click();
    }







}