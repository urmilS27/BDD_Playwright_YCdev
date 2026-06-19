import { Given, When, Then, DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { YCWorld } from '../support/world';
import { PersonalInfoPage } from '../pages/profile/PersonalInfoPage';
import { LocationPage } from '../pages/profile/LocationPage';
import { RolePage } from '../pages/profile/RolePage';
import { ExperiencePage } from '../pages/profile/ExperiencePage';
import { SkillsPage } from '../pages/profile/SkillsPage';
import { CareerPage } from '../pages/profile/CareerPage';
import { SharePage } from '../pages/profile/SharePage';

let personalInfoPage: PersonalInfoPage;
let locationPage: LocationPage;
let rolePage: RolePage;
let experiencePage: ExperiencePage;
let skillsPage: SkillsPage;
let careerPage: CareerPage;
let sharePage: SharePage;

Given('the user is authenticated on Work at a Startup', async function (this: YCWorld) {
  await this.page.goto(this.baseUrlWAS);
  await this.page.waitForLoadState('domcontentloaded');

  const isRedirectedToLogin = this.page.url().includes('sign-in') ||
                               this.page.url().includes('login');

  if (isRedirectedToLogin) {
    throw new Error('auth.json session expired. Re-generate it manually and save storage state.');
  }
});


Given('the user is on the Personal Information page', async function (this: YCWorld) {
  personalInfoPage = new PersonalInfoPage(this.page);
  await personalInfoPage.goto();
});

Given('the user is on the Location page', async function (this: YCWorld) {
  locationPage = new LocationPage(this.page);
  await locationPage.goto();
});

Given('the user is on the Role page', async function (this: YCWorld) {
  rolePage = new RolePage(this.page);
  await rolePage.goto();
});

Given('the user is on the Experience page', async function (this: YCWorld) {
  experiencePage = new ExperiencePage(this.page);
  await experiencePage.goto();
});

Given('the user is on the Skills page', async function (this: YCWorld) {
  skillsPage = new SkillsPage(this.page);
  await skillsPage.goto();
});

Given('the user is on the Career page', async function (this: YCWorld) {
  careerPage = new CareerPage(this.page);
  await careerPage.goto();
});

Given('the user is on the Share page', async function (this: YCWorld) {
  sharePage = new SharePage(this.page);
  await sharePage.goto();
});

When('the user fills in the following personal details:', async function (this: YCWorld, dataTable: DataTable) {
  const data = dataTable.hashes()[0];
  await personalInfoPage.fillFirstName(data.firstName);
  await personalInfoPage.fillLastName(data.lastName);
  await personalInfoPage.fillPhone(data.phone);
  await personalInfoPage.fillLinkedIn(data.linkedin);
});

When('the user selects job search status {string}', async function (this: YCWorld, status: string) {
  await personalInfoPage.selectJobSearchStatus(status as 'actively' | 'open' | 'notLooking');
});

When('the user selects YC affiliation {string}', async function (this: YCWorld, affiliation: string) {
  await personalInfoPage.selectYCaffiliation(affiliation as 'noAffiliation' | 'ycEmployee');
});

When('the user clears the first name field', async function (this: YCWorld) {
  await personalInfoPage.fillFirstName('');
});

When('the user sets city to {string}', async function (this: YCWorld, city: string) {
  await locationPage.fillCity(city);
});

When('the user sets US work authorization to {string}', async function (this: YCWorld, answer: string) {
  await locationPage.selectUSWorkAuth(answer as 'yes' | 'no');
});

When('the user sets visa sponsorship to {string}', async function (this: YCWorld, answer: string) {
  await locationPage.selectVisaSponsorship(answer as 'yes' | 'no');
});

When('the user sets remote work preference to {string}', async function (this: YCWorld, preference: string) {
  await locationPage.selectRemoteWork(preference as 'notRemote' | 'openToRemote' | 'onlyRemote');
});

When('the user sets relocation preference to {string}', async function (this: YCWorld, answer: string) {
  await locationPage.selectRelocate(answer as 'yes' | 'no');
});

When('the user selects job function {string}', async function (this: YCWorld, role: string) {
  await rolePage.selectJobFunction(role as 'eng' | 'design' | 'product' | 'science' | 'sales' | 'marketing' | 'support' | 'recruiting' | 'operations' | 'finance' | 'legal');
});

When('the user selects the following engineering roles:', async function (this: YCWorld, dataTable: DataTable) {
  const roles = dataTable.rows().map(row => row[0]);
  await rolePage.selectEngineeringRoles(roles);
});

When('the user sets GitHub URL to {string}', async function (this: YCWorld, url: string) {
  await rolePage.fillGithub(url);
});

When('the user sets in-school status to {string}', async function (this: YCWorld, answer: string) {
  await rolePage.selectInSchool(answer as 'yes' | 'no');
});

When('the user selects job type {string}', async function (this: YCWorld, jobType: string) {
  await rolePage.selectJobType([jobType as 'fulltime' | 'contract' | 'cofounder']);
});

When('the user sets years of experience to {string}', async function (this: YCWorld, years: string) {
  await rolePage.fillExperience(years);
});

When('the user adds the following skills:', async function (this: YCWorld, dataTable: DataTable) {
  const skills = dataTable.hashes().map(row => ({
    name: row.skill,
    level: row.level as 'beginner' | 'intermediate' | 'advanced'
  }));
  await skillsPage.fillSkills(skills);
});

When('the user selects equity preference {string}', async function (this: YCWorld, preference: string) {
  await careerPage.selectEquity(preference as 'notInterested' | 'someEquity' | 'veryImportant');
});

When('the user selects salary requirement {string}', async function (this: YCWorld, requirement: string) {
  await careerPage.selectSalaryRequirement(requirement as 'minimumOnly' | 'hasMinimum' | 'flexible');
});

When('the user fills in short phrase {string}', async function (this: YCWorld, text: string) {
  await sharePage.fillShortPhrase(text);
});

When('the user fills in what they are looking for {string}', async function (this: YCWorld, text: string) {
  await sharePage.fillLookingFor(text);
});

When('the user fills in their proud project {string}', async function (this: YCWorld, text: string) {
  await sharePage.fillProudProject(text);
});

When('the user saves the share section', async function (this: YCWorld) {
  await sharePage.save();
});

When('the user saves and continues', async function (this: YCWorld) {
  const url = this.page.url();
  if (url.includes('/personal'))        await personalInfoPage.saveAndNext();
  else if (url.includes('/location'))   await locationPage.saveAndNext();
  else if (url.includes('/role'))       await rolePage.saveAndNext();
  else if (url.includes('/experience')) await experiencePage.saveAndNext();
  else if (url.includes('/skills'))     await skillsPage.saveAndNext();
  else if (url.includes('/career'))     await careerPage.saveAndNext();
});

// ─── ASSERTIONS ──────────────────────────────────────────────────

Then('the user should land on the {string} page', async function (this: YCWorld, pageName: string) {
  const urlMap: Record<string, RegExp> = {
    'Location':   /\/application\/location/,
    'Role':       /\/application\/role/,
    'Experience': /\/application\/experience/,
    'Skills':     /\/application\/skills/,
    'Career':     /\/application\/career/,
    'Share':      /\/application\/share/,
  };
  await expect(this.page).toHaveURL(urlMap[pageName]);
});

Then('the profile setup should be marked complete', async function (this: YCWorld) {
  await expect(this.page).toHaveURL(/\/application\/share/);
});

Then('a validation error should be visible', async function (this: YCWorld) {
  const error = this.page.locator('[class*="error"], [class*="alert"], [class*="invalid"]').first();
  await expect(error).toBeVisible();
});