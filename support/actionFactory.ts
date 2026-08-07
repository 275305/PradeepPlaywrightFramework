import { Page } from '@playwright/test';
import { CommonActions } from '../actions/commonActions';
import { DashboardActions } from '../actions/dashboardActions';
import { LoginActions } from '../actions/loginActions';
import { LoggerManager } from '../src/framework/logging/LoggerManager';

export class ActionFactory {
    private readonly page: Page;

    constructor(page: Page) {
        this.page = page;
        LoggerManager.debug('ActionFactory initialized', 'ActionFactory');
    }

    public createLoginActions(): LoginActions {
        LoggerManager.debug('Creating LoginActions', 'ActionFactory');
        return new LoginActions(this.page);
    }

    public createDashboardActions(): DashboardActions {
        LoggerManager.debug('Creating DashboardActions', 'ActionFactory');
        return new DashboardActions(this.page);
    }

    public createCommonActions(): CommonActions {
        LoggerManager.debug('Creating CommonActions', 'ActionFactory');
        return new CommonActions(this.page);
    }
}
