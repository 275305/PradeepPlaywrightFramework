import { Page } from '@playwright/test';
import { CommonPage } from '../pages/commonPage';
import { DashboardPage } from '../pages/dashboardPage';
import { LoginPage } from '../pages/loginPage';
import { LoggerManager } from '../src/framework/logging/LoggerManager';

export class PageFactory {
    private readonly page: Page;

    constructor(page: Page) {
        this.page = page;
        LoggerManager.debug('PageFactory initialized', 'PageFactory');
    }

    public createLoginPage(): LoginPage {
        LoggerManager.debug('Creating LoginPage', 'PageFactory');
        return new LoginPage(this.page);
    }

    public createDashboardPage(): DashboardPage {
        LoggerManager.debug('Creating DashboardPage', 'PageFactory');
        return new DashboardPage(this.page);
    }

    public createCommonPage(): CommonPage {
        LoggerManager.debug('Creating CommonPage', 'PageFactory');
        return new CommonPage(this.page);
    }
}
