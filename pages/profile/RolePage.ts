import { Locator, Page } from '@playwright/test';

export class RolePage {
    page: Page;
    engineering: Locator;
    design: Locator;
    product: Locator;
    science: Locator;
    sales: Locator;
    marketing: Locator;
    support: Locator;
    recruiting: Locator;
    operations: Locator;
    finance: Locator;
    legal: Locator;
    engineeringRoles: Locator;
    github: Locator;
    inSchoolYes: Locator;
    inSchoolNo: Locator;
    schoolName: Locator;
    graduationMonth: Locator;
    graduationYear: Locator;
    internshipRole: Locator;
    fullTimeAfterGrad: Locator;
    internshipStartMonth: Locator;
    internshipStartYear: Locator;
    fullTimeEmployee: Locator;
    contractor: Locator;
    cofounder: Locator;
    experience: Locator;

    constructor(page: Page) {
        this.page = page;
        
        this.engineering = page.locator('input[type="radio"][name="role"][value="eng"]');
        this.design = page.locator('input[type="radio"][name="role"][value="design"]');
        this.product = page.locator('input[type="radio"][name="role"][value="product"]');
        this.science = page.locator('input[type="radio"][name="role"][value="science"]');
        this.sales = page.locator('input[type="radio"][name="role"][value="sales"]');
        this.marketing = page.locator('input[type="radio"][name="role"][value="marketing"]');
        this.support = page.locator('input[type="radio"][name="role"][value="support"]');
        this.recruiting = page.locator('input[type="radio"][name="role"][value="recruiting"]');
        this.operations = page.locator('input[type="radio"][name="role"][value="operations"]');
        this.finance = page.locator('input[type="radio"][name="role"][value="finance"]');
        this.legal = page.locator('input[type="radio"][name="role"][value="legal"]');

        this.engineeringRoles = page.locator('.reactselect__control').getByRole('combobox');

        this.github = page.locator('input[type="text"][name="github"]');
        
        this.inSchoolYes = page.locator('input[type="radio"][name="in_school"][value="yes"]');
        this.inSchoolNo = page.locator('input[type="radio"][name="in_school"][value="no"]');
        this.schoolName = page.getByRole('combobox', { name: 'School Name' });
        this.graduationMonth = page.locator('.month-picker').nth(0).locator('.month select');
        this.graduationYear = page.locator('.month-picker').nth(0).locator('.year select');
        
        this.internshipRole = page.locator('input[type="radio"][name="job_type"][value="intern"]');
        this.fullTimeAfterGrad = page.getByRole('radio', { name: 'A full-time role after graduation' });
        this.internshipStartMonth = page.locator('.month-picker').nth(1).locator('.month select');
        this.internshipStartYear = page.locator('.month-picker').nth(1).locator('.year select');
        this.fullTimeEmployee = page.getByRole('checkbox', { name: 'Full-time employee' });
        
        this.contractor = page.locator('input[type="checkbox"][name="job_type"][value="contract"]');
        this.cofounder = page.locator('input[type="checkbox"][name="job_type"][value="cofounder"]');
        this.experience = page.locator('input[type="number"][name="experience"]');
    }

    async goto() {
        // await this.page.goto('https://www.workatastartup.com/application/role');
        await this.page.goto(`${process.env.WAAS_BASE_URL}/application/role`);
        await this.page.waitForURL(/\/application\/role/);
    }

    async selectJobFunction(role: 'eng' | 'design' | 'product' | 'science' | 'sales' | 'marketing' | 'support' | 'recruiting' | 'operations' | 'finance' | 'legal') {
        const options = {
            eng: this.engineering,
            design: this.design,
            product: this.product,
            science: this.science,
            sales: this.sales,
            marketing: this.marketing,
            support: this.support,
            recruiting: this.recruiting,
            operations: this.operations,
            finance: this.finance,
            legal: this.legal
        };
        await options[role].click();
    }

    // async selectEngineeringRoles(roles: string[]) {
    //     await this.engineeringRoles.click();
    //     await this.engineeringRoles.click();
    //     await this.engineeringRoles.click();
    //     for (const role of roles) {
    //         await this.engineeringRoles.click();
    //         await this.engineeringRoles.fill(role);
    //         await this.page.getByRole('option', { name: role }).click();
    //     }
    // }
    async selectEngineeringRoles(roles: string[]) {
    for (const role of roles) {
        const existingTag = this.page.locator('.reactselect__multi-value__label').filter({ hasText: role });
        if (await existingTag.count() > 0) {
            continue;
        }
        await this.engineeringRoles.click();
        await this.engineeringRoles.fill(role);
        await this.page.getByRole('option', { name: role }).click();
        }
    }


    async fillGithub(url: string) {
        await this.github.clear();
        await this.github.fill(url);
    }

    async selectInSchool(answer: 'yes' | 'no') {
        answer === 'yes' ? await this.inSchoolYes.click() : await this.inSchoolNo.click();
    }

    async fillSchoolName(school: string) {
        await this.schoolName.clear();
        await this.schoolName.pressSequentially(school, { delay: 50 });
        await this.page.getByText(school).click();
    }

    async selectGraduationMonth(month: string) {
        await this.graduationMonth.selectOption(month);
    }

    async selectGraduationYear(year: string) {
        await this.graduationYear.selectOption(year);
    }

    async selectStudentRoleType(type: 'intern' | 'fullTimeAfterGrad') {
        type === 'intern' ? await this.internshipRole.click() : await this.fullTimeAfterGrad.click();
    }

    async selectInternshipStart(month: string, year: string) {
        await this.internshipStartMonth.selectOption(month);
        await this.internshipStartYear.selectOption(year);
    }

    async selectJobType(types: ('fulltime' | 'contract' | 'cofounder')[]) {
        const options = {
            fulltime: this.fullTimeEmployee,
            contract: this.contractor,
            cofounder: this.cofounder
        };
        for (const type of types) {
            const isChecked = await options[type].isChecked();
            if (!isChecked) {
                await options[type].click();
            }
        }
    }

    async fillExperience(years: string) {
        await this.experience.clear();
        await this.experience.fill(years);
    }

    async saveAndNext() {
    await this.page.getByRole('button', { name: 'Save & next' }).click();
    await this.page.waitForLoadState('domcontentloaded');
    }
}