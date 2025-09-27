export class OrangeLocators {
    
    // Login Page Locators
     static USERNAME_INPUT:string = "//input[@placeholder='Username']";
    static PASSWORD_INPUT:string = "//input[@placeholder='Password']";
    static LOGIN_BUTTON:string = "//button[@type='submit']";
    static LOGIN_ERROR_MESSAGE:string = "//p[contains(@class,'alert-content-text')]";
    static REQUIRED_ERROR_MESSAGE:string = "//span[contains(@class,'input-field-error-message')]";
    
    // Dashboard/Main Page Locators
    static  DASHBOARD_HEADER:string = "//h6[contains(@class,'topbar-header-breadcrumb')]";
    static ADMIN_MENU:string = "//span[text()='Admin']";
    
    
    // Admin Page Locators
    static JOB_DROPDOWN:string = "//span[normalize-space()='Job']";
    static JOB_TITLES_OPTION:string = "//a[contains(text(),'Job Titles')]";
    

    
  //Logout
    static PROFILE_MENU:string = "//p[@class='oxd-userdropdown-name']";
    static LOGOUT_OPTION:string = "//a[contains(text(),'Logout')]";
    

}