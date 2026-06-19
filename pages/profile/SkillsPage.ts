import { Page, Locator } from '@playwright/test';

export interface SkillEntry {
    name: string;
    level: 'beginner' | 'intermediate' | 'advanced';
}

export class SkillsPage {
    page: Page;
    skillSearch: Locator;

    constructor(page: Page) {
        this.page = page;
        this.skillSearch = page.locator('.reactselect__control').getByRole('combobox');
    }

    async goto() {
        // await this.page.goto('https://www.workatastartup.com/application/skills');
        await this.page.goto(`${process.env.WAAS_BASE_URL}/application/skills`);
        await this.page.waitForURL(/\/application\/skills/);
    }

    async clearExistingSkills() {
        let removeButtons = this.page.locator('[aria-label="remove"]');
        let count = await removeButtons.count();
        while (count > 0) {
            await removeButtons.first().click();
            await this.page.waitForTimeout(200);
            count = await removeButtons.count();
        }
    }

    async addSkill(skillName: string) {
        await this.skillSearch.click();
        await this.skillSearch.fill(skillName);
        await this.page.getByRole('option', { name: skillName }).click();
    }

    async setSkillLevel(skillName: string, level: 'beginner' | 'intermediate' | 'advanced') {
        await this.page.locator('.item-for-rating')
            .filter({ hasText: skillName })
            .locator(`input[value="${level}"]`)
            .click();
    }

    async fillSkills(skills: SkillEntry[]) {
        await this.clearExistingSkills();
        for (const skill of skills) {
            await this.addSkill(skill.name);
            await this.setSkillLevel(skill.name, skill.level);
        }
    }

    async saveAndNext() {
        await this.page.getByRole('button', { name: 'Save & next' }).click();
        await this.page.waitForURL(/\/application\/career/);
    }
}