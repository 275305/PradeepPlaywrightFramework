import { Page } from '@playwright/test';
import { Assertion } from '../UtilityLibrary/assertion';
import { BaseAction } from '../support/baseAction';
import { PageFactory } from '../support/pageFactory';
import { WaitUtils } from '../UtilityLibrary/waitUtils';
import { BrowserLogger } from '../src/framework/logging/BrowserLogger';

export class DashboardActions extends BaseAction {
    private readonly dashboardPage = new PageFactory(this.page).createDashboardPage();

    constructor(page: Page) {
        super(page, 'DashboardActions');
    }

    public async verifyDashboard(): Promise<void> {
        await WaitUtils.waitForVisible(this.dashboardPage.banner, 10000);
        Assertion.verifyVisible(await this.dashboardPage.banner.isVisible(), 'Dashboard banner is not visible');
        this.logInfo('verifyDashboard', 'Dashboard is visible');
    }

    public async openMenu(): Promise<void> {
        await WaitUtils.waitForVisible(this.dashboardPage.userMenu, 10000);
        BrowserLogger.click(this.dashboardPage.userMenu.toString());
        await this.dashboardPage.userMenu.click();
        this.logInfo('openMenu', 'Opened dashboard menu');
    }

    public async logout(): Promise<void> {
        await WaitUtils.waitForVisible(this.dashboardPage.logoutButton, 10000);
        BrowserLogger.click(this.dashboardPage.logoutButton.toString());
        await this.dashboardPage.logoutButton.click();
        this.logInfo('logout', 'Dashboard logout executed');
    }
}
