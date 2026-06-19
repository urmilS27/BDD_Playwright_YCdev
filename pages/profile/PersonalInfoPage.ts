import { Locator, Page } from '@playwright/test';

export class PersonalInfoPage {
    page: Page;
    myprofilebtn: Locator;
    firstname: Locator;
    lastname: Locator;
    email: Locator;
    countryCode: Locator;
    phone: Locator;
    linkedin: Locator;
    activelyLooking: Locator;
    openToOpportunities: Locator;
    notLooking: Locator;
    noAffiliation: Locator;
    ycEmployee: Locator;
    hiddenCompany: Locator;

    constructor(page: Page) {
        this.page = page;
        this.myprofilebtn = page.getByRole('link', { name: 'My profile' });
        this.firstname = page.locator('input[name="first_name"]');
        this.lastname = page.locator('input[name="last_name"]');
        this.email = page.locator('input[name="email"]');
        this.countryCode = page.locator('.phone-field-container').getByRole('combobox');
        this.phone = page.locator('.phone-field-container input[type="tel"]');
        this.linkedin = page.locator('input[name="linkedin"]');
        this.activelyLooking = page.getByRole('radio', { name: "I'm actively looking for a job" });
        this.openToOpportunities = page.getByRole('radio', { name: "I'm open to new opportunities" });
        this.notLooking = page.getByRole('radio', { name: "I'm not looking for a job / not ready to meet founders yet. HIDE MY PROFILE." });
        this.noAffiliation = page.getByRole('radio', { name: 'No affiliation' });
        this.ycEmployee = page.getByRole('radio', { name: 'Current or former employee at YC company' });
        this.hiddenCompany = page.locator('input[placeholder="Company name"]');
    }

    async goto() {
        // await this.page.goto('https://www.workatastartup.com/application/personal');
        await this.page.goto(`${process.env.WAAS_BASE_URL}/application/personal`);
        await this.page.waitForURL(/\/application\/personal/);

    }

    async navMyprofile() {
        await this.myprofilebtn.click();
        await this.page.waitForURL(/\/application\/personal/);
    }

    async fillFirstName(name: string) {
        await this.firstname.clear();
        await this.firstname.fill(name);
    }

    async fillLastName(name: string) {
        await this.lastname.clear();
        await this.lastname.fill(name);
    }

    async fillEmail(email: string) {
        await this.email.clear();
        await this.email.fill(email);
    }

    async selectCountryCode(country: string, fullOption: string) {
        await this.countryCode.click();
        await this.countryCode.fill(country);
        await this.page.getByRole('option', { name: fullOption }).click();
    }

    async fillLinkedIn(url: string) {
        await this.linkedin.clear();
        await this.linkedin.fill(url);
    }

    async fillPhone(number: string) {
        await this.phone.clear();
        await this.phone.fill(number);
    }

    async selectJobSearchStatus(status: 'actively' | 'open' | 'notLooking') {
        const options = {
            actively: this.activelyLooking,
            open: this.openToOpportunities,
            notLooking: this.notLooking
        };
        await options[status].click();
    }

    async selectYCaffiliation(affiliation: 'noAffiliation' | 'ycEmployee') {
        const options = {
            noAffiliation: this.noAffiliation,
            ycEmployee: this.ycEmployee
        };
        await options[affiliation].click();
    }

    async fillHiddenCompany(company: string) {
        await this.hiddenCompany.fill(company);
    }

    async saveAndNext() {
        await this.page.getByRole('button', { name: 'Save & next' }).click();
        await this.page.waitForURL(/\/application\/location/);

    }
}