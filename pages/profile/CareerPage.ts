import { Page } from '@playwright/test';

export interface CompanySizeEntry {
    label: string;
    preference: 'low' | 'medium' | 'high';
}

export interface CareerData {
    companySizes: CompanySizeEntry[];
    equity: 'notInterested' | 'someEquity' | 'veryImportant';
    salary: 'minimumOnly' | 'hasMinimum' | 'flexible';
}

export class CareerPage {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async goto() {
        // await this.page.goto('https://www.workatastartup.com/application/career');
        await this.page.goto(`${process.env.WAAS_BASE_URL}/application/career`);
        await this.page.waitForURL(/\/application\/career/);
    }

    async setCompanySizePreferences(sizes: CompanySizeEntry[]) {
        for (const size of sizes) {
            await this.page.locator('.item-for-rating')
                .filter({ hasText: size.label })
                .locator(`input[value="${size.preference}"]`)
                .click();
        }
    }

    async selectEquity(preference: 'notInterested' | 'someEquity' | 'veryImportant') {
        const options = {
            notInterested: this.page.getByRole('radio', { name: "I'm not that interested in startup equity" }),
            someEquity: this.page.getByRole('radio', { name: "I'd be interested in getting some equity at a promising company" }),
            veryImportant: this.page.getByRole('radio', { name: 'Equity is very important to me' })
        };
        await options[preference].click();
    }

    async selectSalaryRequirement(requirement: 'minimumOnly' | 'hasMinimum' | 'flexible') {
        const options = {
            minimumOnly: this.page.getByRole('radio', { name: "Yes, I'm only interested in salaries at or above my minimum" }),
            hasMinimum: this.page.getByRole('radio', { name: 'I have a minimum in mind, but would consider offers below it for the right company' }),
            flexible: this.page.getByRole('radio', { name: "I'm flexible, or not sure what my requirements are yet" })
        };
        await options[requirement].click();
    }

    async fillCareer(data: CareerData) {
        await this.setCompanySizePreferences(data.companySizes);
        await this.selectEquity(data.equity);
        await this.selectSalaryRequirement(data.salary);
    }

    async saveAndNext() {
        await this.page.getByRole('button', { name: 'Save & next' }).click();
        await this.page.waitForURL(/\/application\/share/);
    }
}