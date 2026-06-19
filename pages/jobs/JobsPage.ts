import { Locator, Page } from '@playwright/test';

export class JobsPage {
    page: Page;
    jobslink: Locator;
    startupJob: Locator;
    searchJob: Locator;
    clearFilter: Locator;
    allTab: Locator;
    savedTab: Locator;
    useProfileFilters: Locator;
    sortByCombobox: Locator;
    noResultsMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.jobslink = page.getByRole('link', { name: 'Startup Jobs' });
        this.startupJob = page.getByRole('link', { name: 'Find a job ›' });
        this.searchJob = page.getByRole('searchbox', { name: 'search' });
        this.clearFilter = page.getByRole('link', { name: 'Clear filters' });
        this.allTab = page.getByText('All', { exact: true }).first();
        this.savedTab = page.locator('p.font-medium.text-gray-400', { hasText: 'Saved' });
        this.useProfileFilters = page.locator('a', { hasText: 'Use filters from my profile' });
        this.sortByCombobox = page.locator('label', { hasText: 'Sort by' }).locator('..').locator('.reactselect__control').getByRole('combobox');
        this.noResultsMessage = page.getByText('No matching jobs found.');
    }

    async goto() {
        // await this.page.goto('https://www.ycombinator.com/');
        await this.page.goto(process.env.YC_BASE_URL!);
        await this.page.waitForLoadState('domcontentloaded');
    }

    async joblinkpage() {
        await this.jobslink.click();
        await this.startupJob.click();
    }

    async clearFilterC() {
        await this.clearFilter.click();
        await this.page.waitForLoadState('domcontentloaded');
    }

    async searchComp(query: string) {
        await this.searchJob.clear();
        await this.searchJob.fill(query);
        await this.page.waitForLoadState('domcontentloaded');
    }

    async selectCompany(companyName: string) {

    // const [newPage] = await Promise.all([
    //     this.page.context().waitForEvent('page'),
    //     this.page.locator(`img[alt="${companyName}"]`).first().click()
    // ]);

    const companySlug = companyName.toLowerCase().replace(/\s+/g, '-');

    const [newPage] = await Promise.all([
        this.page.context().waitForEvent('page'),
        this.page.locator(`a[href="/companies/${companySlug}"]`).first().click()
    ]);

    await newPage.waitForLoadState('domcontentloaded');
    return newPage;
    }

    async selectFirstCompany() {
        const [newPage] = await Promise.all([
            this.page.context().waitForEvent('page'),
            this.page.locator('div.directory-list a').first().click()
        ]);
        await newPage.waitForLoadState('domcontentloaded');
        return newPage;
    }

    async viewRoleDetail(page: Page, jobTitle: string) {
        const [newPage] = await Promise.all([
            page.context().waitForEvent('page'),
            page.getByRole('link', { name: jobTitle }).click()
        ]);
        await newPage.waitForLoadState('domcontentloaded');
        return newPage;
    }

    async hasCompanyResults(): Promise<boolean> {
        return !(await this.noResultsMessage.isVisible());
    }

    // async saveJobs(count: number) {
    //     const companyBlock = this.page.locator('.bg-beige-lighter.mb-5.rounded.pb-0').first();
    //     const saveButtons = companyBlock.locator('span[data-no-row-click="true"]')
    //         .filter({ has: this.page.locator('[data-icon="star"]') });
    //     const total = await saveButtons.count();
    //     const toSave = Math.min(count, total);
    //     for (let i = 0; i < toSave; i++) {
    //         await saveButtons.nth(i).click();
    //         await this.page.waitForTimeout(300);
    //     }
    // }

    async saveJobs(count: number) {
    const companyBlock = this.page.locator('.bg-beige-lighter.mb-5.rounded.pb-0').first();
    await companyBlock.waitFor({ state: 'visible' });

    const saveButtons = companyBlock.locator('span[data-no-row-click="true"]')
        .filter({ has: this.page.locator('[data-icon="star"]') });

    const total = await saveButtons.count();
    const toSave = Math.min(count, total);

    for (let i = 0; i < toSave; i++) {
        const btn = saveButtons.nth(i);
        if (await btn.isVisible()) {
            await btn.click();
            await this.page.waitForTimeout(300);
        }
    }
    }

    async sortBy(option: 'Newest jobs' | 'Active companies' | 'Most recently funded') {
        await this.sortByCombobox.click();
        await this.page.getByRole('option', { name: option }).click();
    }

    async applyProfileFilters() {
        await this.useProfileFilters.click();
        await this.page.waitForLoadState('domcontentloaded');
    }

    async switchToSaved() {
        await this.savedTab.click();
        await this.page.waitForLoadState('domcontentloaded');
    }

    async switchToAll() {
        await this.allTab.click();
        await this.page.waitForLoadState('domcontentloaded');
    }
}