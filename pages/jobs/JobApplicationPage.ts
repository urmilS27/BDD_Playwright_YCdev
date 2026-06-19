import { Page, Locator, expect } from "@playwright/test"

export class JobApply{
    page: Page
    applybtn: Locator
    jobdesc:Locator
    closebtn: Locator
    submitbtn: Locator

    constructor(page: Page){
        this.page=page;
        this.applybtn=page.getByText('Apply', { exact: true })
        this.jobdesc=page.locator('[role="dialog"] textarea')
        this.closebtn=page.getByRole('button', { name: 'Close' })
        this.submitbtn=page.getByRole('button', { name: 'Send' })
    }

    async jobDesc(){
        await this.jobdesc.fill("Hi, I'm a QA automation engineer with experience in Playwright and TypeScript, excited about this role.");
    }

    async applynow(){
        await this.applybtn.first().click();
    }

    async close(){
        await this.closebtn.click();
    }

    async submit(){
        await this.submitbtn.click();
    }
}