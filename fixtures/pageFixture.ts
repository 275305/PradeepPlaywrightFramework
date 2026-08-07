import { Page } from '@playwright/test';
import { BrowserFixture } from './browserFixture';
import { ActionFactory } from '../support/actionFactory';
import { CommonActions } from '../actions/commonActions';
import { DashboardActions } from '../actions/dashboardActions';
import { LoginActions } from '../actions/loginActions';
import { LoggerManager } from '../src/framework/logging/LoggerManager';

export class PageFixture {
    public readonly browserFixture: BrowserFixture;
    public readonly page: Page;
    public readonly loginActions: LoginActions;
    public readonly dashboardActions: DashboardActions;
    public readonly commonActions: CommonActions;

    constructor(browserFixture: BrowserFixture) {
        if (!browserFixture.page) {
            throw new Error('Browser fixture page is not initialized');
        }
        LoggerManager.start('PageFixture initialization', 'PageFixture');
        this.browserFixture = browserFixture;
        this.page = browserFixture.page;
        const actionFactory = new ActionFactory(this.page);
        this.loginActions = actionFactory.createLoginActions();
        this.dashboardActions = actionFactory.createDashboardActions();
        this.commonActions = actionFactory.createCommonActions();
        LoggerManager.end('PageFixture initialization completed', 'PageFixture');
    }
}
