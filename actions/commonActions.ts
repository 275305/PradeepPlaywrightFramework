import { Page } from '@playwright/test';
import { BaseAction } from '../support/baseAction';
import { PageFactory } from '../support/pageFactory';
import { WaitUtils } from '../UtilityLibrary/waitUtils';
import { BrowserLogger } from '../src/framework/logging/BrowserLogger';

export class CommonActions extends BaseAction {
    private readonly commonPage = new PageFactory(this.page).createCommonPage();

    constructor(page: Page) {
        super(page, 'CommonActions');
    }

    public async waitForPageLoad(): Promise<void> {
        await WaitUtils.waitForLoadState(this.page, 'load');
        await WaitUtils.waitForHidden(this.commonPage.loader);
        this.logInfo('waitForPageLoad', 'Page load completed');
    }

    public async navigateTo(url: string): Promise<void> {
        BrowserLogger.navigation(url);
        await this.page.goto(url, { waitUntil: 'domcontentloaded' });
        await this.waitForPageLoad();
        this.logInfo('navigateTo', `Navigated to ${url}`);
    }
}
