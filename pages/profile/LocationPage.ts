import { Locator, Page } from '@playwright/test';

export class LocationPage {
    page: Page;
    cityInput: Locator;
    usWorkAuthYes: Locator;
    usWorkAuthNo: Locator;
    visaSponsorshipYes: Locator;
    visaSponsorshipNo: Locator;
    notRemote: Locator;
    openToRemote: Locator;
    onlyRemote: Locator;
    relocateNo: Locator;
    relocateYes: Locator;

    constructor(page: Page) {
        this.page = page;
        this.cityInput = page.locator('input[name="city_current"]');
        this.usWorkAuthYes = page.locator('input[name="us_authorized"][value="yes"]');
        this.usWorkAuthNo = page.locator('input[name="us_authorized"][value="no"]');
        this.visaSponsorshipYes = page.locator('input[name="us_visa_sponsorship"][value="yes"]');
        this.visaSponsorshipNo = page.locator('input[name="us_visa_sponsorship"][value="no"]');
        this.notRemote = page.locator('input[name="remote"][value="no"]');
        this.openToRemote = page.locator('input[name="remote"][value="yes"]');
        this.onlyRemote = page.locator('input[name="remote"][value="only"]');
        this.relocateNo = page.locator('input[name="relocate"][value="no"]');
        this.relocateYes = page.locator('input[name="relocate"][value="yes"]');
    }

    async goto() {
        // await this.page.goto('https://www.workatastartup.com/application/location');
        await this.page.goto(`${process.env.WAAS_BASE_URL}/application/location`);
        await this.page.waitForURL(/\/application\/location/);
    }

    async fillCity(city: string) {
        await this.cityInput.clear();
        await this.cityInput.fill(city);
        await this.page.getByRole('option', { name: city }).first().click();
    }

    async selectUSWorkAuth(answer: 'yes' | 'no') {
        answer === 'yes' ? await this.usWorkAuthYes.click() : await this.usWorkAuthNo.click();
    }

    async selectVisaSponsorship(answer: 'yes' | 'no') {
        answer === 'yes' ? await this.visaSponsorshipYes.click() : await this.visaSponsorshipNo.click();
    }

    async selectRemoteWork(preference: 'notRemote' | 'openToRemote' | 'onlyRemote') {
        const options = {
            notRemote: this.notRemote,
            openToRemote: this.openToRemote,
            onlyRemote: this.onlyRemote
        };
        await options[preference].click();
    }

    async selectRelocate(answer: 'yes' | 'no') {
        answer === 'yes' ? await this.relocateYes.click() : await this.relocateNo.click();
    }

    async saveAndNext() {
    await this.page.getByRole('button', { name: 'Save & next' }).click();
    await this.page.waitForLoadState('domcontentloaded');
    await this.page.waitForURL(/\/application\/role/);
    }
}