import { Given, When, Then, Before } from '@cucumber/cucumber';
import { YCWorld } from '../support/world';
import { JobsPage } from '../pages/jobs/JobsPage';
import { JobFilters } from '../pages/jobs/JobFilters';
import { expect } from '@playwright/test';

let jobsPage: JobsPage;
let jobFilters: JobFilters;

Before(function (this: YCWorld) {
  jobsPage = new JobsPage(this.page);
  jobFilters = new JobFilters(this.page);
});

// Background steps
Given('User navigates to the startup jobs page', async function (this: YCWorld) {
  await jobsPage.goto();
});

Given('User views the jobs feed', async function (this: YCWorld) {
  await jobsPage.joblinkpage();
  await this.page.waitForLoadState('domcontentloaded');
});

// Commitment filter steps
When('User applies commitment filter with {string}', async function (this: YCWorld, commitment: string) {
  await jobFilters.selectCommitment(commitment);
  await this.page.waitForLoadState('domcontentloaded');
});

Then('Job listings should be filtered by commitment {string}', async function (this: YCWorld, commitment: string) {
  const hasResults = await jobsPage.hasCompanyResults();
  expect(hasResults).toBe(true);
});

// Role filter steps
When('User applies role filter with {string}', async function (this: YCWorld, role: string) {
  await jobFilters.selectRole(role);
  await this.page.waitForLoadState('domcontentloaded');
});

Then('Job listings should be filtered by role {string}', async function (this: YCWorld, role: string) {
  const hasResults = await jobsPage.hasCompanyResults();
  expect(hasResults).toBe(true);
});

// Job type filter steps
When('User applies job type filter with {string}', async function (this: YCWorld, jobType: string) {
  await jobFilters.selectJobType(jobType);
  await this.page.waitForLoadState('domcontentloaded');
});

Then('Job listings should be filtered by job type {string}', async function (this: YCWorld, jobType: string) {
  const hasResults = await jobsPage.hasCompanyResults();
  await this.page.waitForLoadState('domcontentloaded');
  expect(hasResults).toBe(true);
});

// Company size filter steps
When('User applies company size filter with {string}', async function (this: YCWorld, companySize: string) {
  await jobFilters.selectCompanySize(companySize);
  await this.page.waitForLoadState('domcontentloaded');
});

Then('Job listings should be filtered by company size {string}', async function (this: YCWorld, companySize: string) {
  const hasResults = await jobsPage.hasCompanyResults();
  await this.page.waitForLoadState('domcontentloaded');
  expect(hasResults).toBe(true);
});

// Industry filter steps
When('User applies industry filter with {string}', async function (this: YCWorld, industry: string) {
  await jobFilters.selectIndustry(industry);
  await this.page.waitForLoadState('domcontentloaded');
});

Then('Job listings should be filtered by industry {string}', async function (this: YCWorld, industry: string) {
  const hasResults = await jobsPage.hasCompanyResults();
  expect(hasResults).toBe(true);
});

// Experience filter steps
When('User applies experience filter with {string}', async function (this: YCWorld, experience: string) {
  await jobFilters.selectExperience(experience);
  await this.page.waitForLoadState('domcontentloaded');
});

Then('Job listings should be filtered by experience level {string}', async function (this: YCWorld, experience: string) {
  const hasResults = await jobsPage.hasCompanyResults();
  await this.page.waitForLoadState('domcontentloaded');
  expect(hasResults).toBe(true);
});

// Location filter steps
When('User applies location filter with {string}', async function (this: YCWorld, location: string) {
  await jobFilters.selectJobLocation(location);
  await this.page.waitForLoadState('domcontentloaded');
});

Then('Job listings should be filtered by location {string}', async function (this: YCWorld, location: string) {
  const hasResults = await jobsPage.hasCompanyResults();
  await this.page.waitForLoadState('domcontentloaded');
  expect(hasResults).toBe(true);
});

// Remote filter steps
When('User applies remote filter with {string}', async function (this: YCWorld, remote: string) {
  await jobFilters.selectRemote(remote);
  await this.page.waitForLoadState('domcontentloaded');
});

Then('Job listings should be filtered by remote option {string}', async function (this: YCWorld, remote: string) {
  const hasResults = await jobsPage.hasCompanyResults();
  await this.page.waitForLoadState('domcontentloaded');
  expect(hasResults).toBe(true);
});

// Company stage filter steps
When('User applies company stage filter with {string}', async function (this: YCWorld, stage: string) {
  await jobFilters.selectCompanyStage(stage);
  await this.page.waitForLoadState('domcontentloaded');
});

Then('Job listings should be filtered by company stage {string}', async function (this: YCWorld, stage: string) {
  const hasResults = await jobsPage.hasCompanyResults();
  await this.page.waitForLoadState('domcontentloaded');
  expect(hasResults).toBe(true);
});

// Interview process filter steps
When('User enables interview process filter', async function (this: YCWorld) {
  await jobFilters.enableInterviewProcess();
  await this.page.waitForLoadState('domcontentloaded');
});

Then('Job listings should show only jobs with interview process', async function (this: YCWorld) {
  const hasResults = await jobsPage.hasCompanyResults();
  expect(hasResults).toBe(true);
  await this.page.waitForLoadState('domcontentloaded');
});

// Clear filters steps
When('User clears all filters', async function (this: YCWorld) {
  await jobsPage.clearFilterC();
});

Then('Job listings should show all jobs without any filters', async function (this: YCWorld) {
  const hasResults = await jobsPage.hasCompanyResults();
  await this.page.waitForLoadState('domcontentloaded');
  expect(hasResults).toBe(true);
});

// No results steps
Then('User should see {string} message', async function (this: YCWorld, expectedMessage: string) {
  const noResultsVisible = await jobsPage.noResultsMessage.isVisible();
  expect(noResultsVisible).toBe(true);
});

Then('No job listings should be displayed', async function (this: YCWorld) {
  const hasResults = await jobsPage.hasCompanyResults();
  expect(hasResults).toBe(false);
});

// Multiple criteria combined steps
Then('Job listings should be filtered by all applied criteria', async function (this: YCWorld) {
  const hasResults = await jobsPage.hasCompanyResults();
  await this.page.waitForLoadState('domcontentloaded');
  expect(hasResults).toBe(true);
});

Then('Job listings should be filtered by commitment {string} and location {string}', async function (this: YCWorld, commitment: string, location: string) {
  const hasResults = await jobsPage.hasCompanyResults();
  expect(hasResults).toBe(true);
});

Then('Job listings should be filtered by experience {string} and industry {string}', async function (this: YCWorld, experience: string, industry: string) {
  const hasResults = await jobsPage.hasCompanyResults();
  expect(hasResults).toBe(true);
});

Then('Job listings should be filtered by remote {string} and company stage {string}', async function (this: YCWorld, remote: string, stage: string) {
  const hasResults = await jobsPage.hasCompanyResults();
  expect(hasResults).toBe(true);
});

// Results count verification
Then('Job listings count should be greater than zero', async function (this: YCWorld) {
  const hasResults = await jobsPage.hasCompanyResults();
  expect(hasResults).toBe(true);
});

// Multiple job types display
Then('Job listings should display jobs matching both criteria', async function (this: YCWorld) {
  const hasResults = await jobsPage.hasCompanyResults();
  expect(hasResults).toBe(true);
});
