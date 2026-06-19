import * as dotenv from 'dotenv';
dotenv.config();

import { World, IWorldOptions, setWorldConstructor, setDefaultTimeout } from '@cucumber/cucumber';
import { Browser, BrowserContext, Page } from '@playwright/test';

setDefaultTimeout(60 * 1000);

export class YCWorld extends World {
  browser!: Browser;
  context!: BrowserContext;
  page!:    Page;

  baseUrlYC:  string;
  baseUrlWAS: string;

  constructor(options: IWorldOptions) {
    super(options);
    this.baseUrlYC  = process.env.YC_BASE_URL  ?? 'https://www.ycombinator.com';
    this.baseUrlWAS = process.env.WAAS_BASE_URL ?? 'https://www.workatastartup.com';
  }
}

setWorldConstructor(YCWorld);