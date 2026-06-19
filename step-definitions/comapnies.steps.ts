import { Given, When, Then, DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { YCWorld } from '../support/world';
import { CompaniesFilterPage, NestedFilter } from '../pages/companies/CompaniesFilterPage';

let companiesFilterPage: CompaniesFilterPage;

Given('the user is on the YC companies directory', async function (this: YCWorld) {
  companiesFilterPage = new CompaniesFilterPage(this.page);
  await companiesFilterPage.goto();
});

When('the user searches for {string}', async function (this: YCWorld, query: string) {
  await companiesFilterPage.search(query);
});

When('the user opens the first company in the list', async function (this: YCWorld) {
  await companiesFilterPage.openFirstCompanyAndValidate();
});

When('the user selects top filters:', async function (this: YCWorld, dataTable: DataTable) {
  const filters = dataTable.rows().map(row => row[0]);
  await companiesFilterPage.selectTopFilters(filters);
});

When('the user selects batch filters:', async function (this: YCWorld, dataTable: DataTable) {
  const batches = dataTable.rows().map(row => row[0]);
  await companiesFilterPage.selectBatch(batches);
});

When('the user selects flat industry filters:', async function (this: YCWorld, dataTable: DataTable) {
  const industries = dataTable.rows().map(row => row[0]);
  await companiesFilterPage.selectFlatIndustry(industries);
});

When('the user selects flat HQ region filters:', async function (this: YCWorld, dataTable: DataTable) {
  const regions = dataTable.rows().map(row => row[0]);
  await companiesFilterPage.selectFlatHQRegion(regions);
});

When('the user sorts by {string}', async function (this: YCWorld, option: string) {
  await companiesFilterPage.sortBy(option as 'Default' | 'Launch Date');
});

When('the user selects nested industry filters:', async function (this: YCWorld, dataTable: DataTable) {
  const filters: NestedFilter[] = dataTable.hashes().map(row => ({
    parent: row.parent,
    children: row.children
      ? row.children.split(',').map((c: string) => c.trim()).filter(Boolean)
      : []
  }));
  await companiesFilterPage.selectNestedIndustry(filters);
});

When('the user selects nested HQ region filters:', async function (this: YCWorld, dataTable: DataTable) {
  const filters: NestedFilter[] = dataTable.hashes().map(row => ({
    parent: row.parent,
    children: row.children
      ? row.children.split(',').map((c: string) => c.trim()).filter(Boolean)
      : []
  }));
  await companiesFilterPage.selectNestedHQRegion(filters);
});

Then('the results should contain companies matching {string}', async function (this: YCWorld, query: string) {
  const companyLinks = this.page.locator('a[href^="/companies/"]').filter({ has: this.page.locator('img') });
  await expect(companyLinks.first()).toBeVisible();
  const names = await this.page.locator('a[href^="/companies/"] span').allTextContents();
  const hasMatch = names.some(name => name.toLowerCase().includes(query.toLowerCase()));
  expect(hasMatch).toBeTruthy();
});

Then('the company detail page should be displayed', async function (this: YCWorld) {
  await expect(this.page).toHaveURL(/\/companies\/[^/]+$/);
});

Then('the company list should be updated', async function (this: YCWorld) {
  const companyLinks = this.page.locator('a[href^="/companies/"]').filter({ has: this.page.locator('img') });
  await expect(companyLinks.first()).toBeVisible();
});

Then('no company results should be displayed', async function (this: YCWorld) {
  await this.page.waitForTimeout(1000);

  const companyLinks = this.page.locator('a[href^="/companies/"]').filter({ has: this.page.locator('img') });
  const count = await companyLinks.count();
  expect(count).toBe(0);
});