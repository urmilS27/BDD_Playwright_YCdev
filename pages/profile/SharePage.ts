import { Page, Locator } from '@playwright/test';

export class SharePage {
    page: Page;
    shortPhrase: Locator;
    lookingFor: Locator;
    proudProject: Locator;

    constructor(page: Page) {
        this.page = page;
        this.shortPhrase = page.locator('input[type="text"][name="short_phrase"]');
        this.lookingFor = page.locator('textarea[name="looking_for"]');
        this.proudProject = page.locator('textarea[name="proud_project"]');
    }

    async goto() {
        // await this.page.goto('https://www.workatastartup.com/application/share');
        await this.page.goto(`${process.env.WAAS_BASE_URL}/application/share`);
        await this.page.waitForURL(/\/application\/share/);
    }

    async fillShortPhrase(text: string) {
        await this.shortPhrase.clear();
        await this.shortPhrase.fill(text);
    }

    async fillLookingFor(text: string) {
        await this.lookingFor.clear();
        await this.lookingFor.fill(text);
    }

    async fillProudProject(text: string) {
        await this.proudProject.clear();
        await this.proudProject.fill(text);
    }

    async fillShare(data: { shortPhrase: string; lookingFor: string; proudProject?: string }) {
        await this.fillShortPhrase(data.shortPhrase);
        await this.fillLookingFor(data.lookingFor);
        if (data.proudProject) {
            await this.fillProudProject(data.proudProject);
        }
    }

    async save() {
        await this.page.getByRole('button', { name: 'Save & next' }).click();
    }
}