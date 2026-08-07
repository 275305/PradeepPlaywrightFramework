import { Locator, Page } from '@playwright/test';
import { BasePage } from '../support/basePage';

export class CommonPage extends BasePage {
    public readonly navigationBar: Locator;
    public readonly footer: Locator;
    public readonly loader: Locator;

    constructor(page: Page) {
        super(page);
        this.navigationBar = page.locator('nav');
        this.footer = page.locator('footer');
        this.loader = page.locator('.loading-indicator');
    }
}
