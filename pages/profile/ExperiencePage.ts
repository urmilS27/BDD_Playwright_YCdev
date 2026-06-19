import { Page, Locator } from '@playwright/test';

export interface WorkHistoryEntry {
    employer: string;
    title: string;
    location?: string;
    fromMonth: string;
    fromYear: string;
    currentlyWorking: boolean;
    toMonth?: string;
    toYear?: string;
    description: string;
}

export class ExperiencePage {
    page: Page;
    addAnotherBtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.addAnotherBtn = page.getByText('+ add another');
    }

    async goto() {
        // await this.page.goto('https://www.workatastartup.com/application/experience');
        await this.page.goto(`${process.env.WAAS_BASE_URL}/application/experience`);
        await this.page.waitForURL(/\/application\/experience/);
    }

    async fillWorkHistory(entries: WorkHistoryEntry[]) {
        const maxEntries = 3;
        const targetCount = Math.min(entries.length, maxEntries);

        let existing = await this.page.locator('div.mini-form.position').count();

        while (existing > targetCount) {
            await this.page.locator('div.mini-form.position').last().getByRole('button', { name: 'Remove' }).click();
            await this.page.waitForTimeout(300);
            existing = await this.page.locator('div.mini-form.position').count();
        }

        for (let i = 0; i < targetCount; i++) {
            if (i >= existing) {
                await this.addAnotherBtn.click();
                await this.page.waitForTimeout(300);
            }
            await this.fillSingleEntry(i, entries[i]);
        }
    }

    async fillAutoComplete(input: Locator, value: string) {
        await input.click({ clickCount: 3 });
        await input.pressSequentially(value, { delay: 100 });
        await this.page.waitForTimeout(1000);
        await input.press('ArrowDown');
        await input.press('Enter');
    }

    async fillSingleEntry(index: number, entry: WorkHistoryEntry) {
        const container = this.page.locator('div.mini-form.position').nth(index);

        await this.fillAutoComplete(
            container.getByRole('combobox', { name: 'Employer Name' }),
            entry.employer
        );

        await this.fillAutoComplete(
            container.getByRole('combobox', { name: 'Title' }),
            entry.title
        );

        if (entry.location) {
            await container.locator('input[placeholder="Location (optional)"]').fill(entry.location);
        }

        await container.locator('.month-picker').nth(0).locator('.month select').selectOption(entry.fromMonth);
        await container.locator('.month-picker').nth(0).locator('.year select').selectOption(entry.fromYear);

        const checkbox = container.locator('input[type="checkbox"][name="is_current"]');
        const isChecked = await checkbox.isChecked();
        if (entry.currentlyWorking !== isChecked) {
            await checkbox.click();
        }

        if (!entry.currentlyWorking && entry.toMonth && entry.toYear) {
            await container.locator('.month-picker').nth(1).locator('.month select').selectOption(entry.toMonth);
            await container.locator('.month-picker').nth(1).locator('.year select').selectOption(entry.toYear);
        }

        await container.locator('textarea').fill(entry.description);
    }

    async saveAndNext() {
        await this.page.getByRole('button', { name: 'Save & next' }).click();
        await this.page.waitForURL(/\/application\/skills/);
    }
}