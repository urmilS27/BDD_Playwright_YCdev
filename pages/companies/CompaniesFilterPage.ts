import { Page, Locator, expect } from '@playwright/test';

export interface NestedFilter {
  parent: string;
  children: string[];
}

export class CompaniesFilterPage {
  page: Page;
  searchBox: Locator;
  sortBySelect: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchBox = page.getByPlaceholder('Search...');
    this.sortBySelect = page.locator('select');
  }

  async goto() {
    // await this.page.goto('https://www.ycombinator.com/companies');
    await this.page.goto(`${process.env.YC_BASE_URL}/companies`);
    await this.page.waitForLoadState('domcontentloaded');
  }

  async checkByLabel(labelText: string) {
    const label = this.page.locator('label').filter({ hasText: labelText }).first();
    const checkbox = label.locator('input[type="checkbox"]');
    if (!(await checkbox.isChecked())) await checkbox.check({ force: true });
    await this.page.waitForTimeout(500);
  }

  async openSubDropdown(parentText: string) {
    const parentLabel = this.page.locator('label').filter({ hasText: parentText }).first();
    const dropdownButton = parentLabel.locator('xpath=ancestor::*[contains(@class,"relative")][1]//button').first();
    await dropdownButton.click({ force: true });
    await this.page.waitForTimeout(500);
  }

  async selectTopFilters(filters: string[]) {
    for (const filter of filters) await this.checkByLabel(filter);
  }

  async selectBatch(batches: string[]) {
    for (const batch of batches) await this.checkByLabel(batch);
  }

  async selectBottomFilters(filters: string[]) {
    for (const filter of filters) await this.checkByLabel(filter);
  }

  async selectFlatIndustry(industries: string[]) {
    for (const industry of industries) await this.checkByLabel(industry);
  }

  async selectFlatHQRegion(regions: string[]) {
    for (const region of regions) await this.checkByLabel(region);
  }

  async selectNestedIndustry(industries: NestedFilter[]) {
    for (const industry of industries) industry.children.length > 0 ? 
    (await this.openSubDropdown(industry.parent), await Promise.all(industry.children.map(child => this.checkByLabel(child)))) : await this.checkByLabel(industry.parent);
  }

  async selectNestedHQRegion(regions: NestedFilter[]) {
    for (const region of regions) region.children.length > 0 ? (await this.openSubDropdown(region.parent), await Promise.all(region.children.map(child => this.checkByLabel(child)))) : await this.checkByLabel(region.parent);
  }

  async openFirstCompanyAndValidate() {
    const firstCompany = this.page.locator('a[href^="/companies/"]').filter({ has: this.page.locator('img') }).first();
    const companyName = (await firstCompany.locator('span').first().innerText()).trim();
    await firstCompany.scrollIntoViewIfNeeded();
    await firstCompany.click();
    await expect(this.page).toHaveURL(/\/companies\/[^/]+$/);
    await expect(this.page.locator('div.text-xl.font-medium a')).toContainText(companyName);
  }

  async sortBy(option: 'Default' | 'Launch Date') {
    await this.sortBySelect.selectOption({ label: option });
    await this.page.waitForTimeout(500);
  }

  async search(query: string) {
    await this.searchBox.fill(query);
    await this.page.waitForTimeout(500);
  }
}