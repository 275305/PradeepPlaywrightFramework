import { Locator, Page } from '@playwright/test';
import { BasePage } from '../support/basePage';

export class DashboardPage extends BasePage {
    public readonly banner: Locator;
    public readonly userMenu: Locator;
    public readonly logoutButton: Locator;

    constructor(page: Page) {
        super(page);
        this.banner = page.locator('header .dashboard-banner');
        this.userMenu = page.locator('#user-menu');
        this.logoutButton = page.locator('button.logout');
    }
}
