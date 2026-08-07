import { Page } from '@playwright/test';
import { ConfigReader } from '../config/configReader';
import { Assertion } from '../UtilityLibrary/assertion';
import { BaseAction } from '../support/baseAction';
import { PageFactory } from '../support/pageFactory';
import { WaitUtils } from '../UtilityLibrary/waitUtils';
import { BrowserLogger } from '../src/framework/logging/BrowserLogger';

export class LoginActions extends BaseAction {
    private readonly loginPage = new PageFactory(this.page).createLoginPage();

    constructor(page: Page) {
        super(page, 'LoginActions');
    }

    public get errorMessageLocator() {
        return this.loginPage.errorMessage;
    }

    public async navigateToLogin(): Promise<void> {
        this.logInfo('navigateToLogin', `Navigating to ${ConfigReader.config.baseUrl}`);
        BrowserLogger.navigation(ConfigReader.config.baseUrl);
        await this.page.goto(ConfigReader.config.baseUrl, {
            waitUntil: 'load',
            timeout: ConfigReader.config.timeout
        });
    }

    public async enterUsername(username: string): Promise<void> {
        await WaitUtils.waitForVisible(this.loginPage.usernameInput, ConfigReader.config.timeout);
        BrowserLogger.fill(this.loginPage.usernameInput.toString());
        await this.loginPage.usernameInput.fill(username);
        this.logDebug('enterUsername', 'Entered username');
    }

    public async enterPassword(password: string): Promise<void> {
        await WaitUtils.waitForVisible(this.loginPage.passwordInput, ConfigReader.config.timeout);
        BrowserLogger.fill(this.loginPage.passwordInput.toString());
        await this.loginPage.passwordInput.fill(password);
        this.logDebug('enterPassword', 'Entered password');
    }

    public async clickLogin(): Promise<void> {
        await WaitUtils.waitForEnabled(this.loginPage.loginButton, ConfigReader.config.timeout);
        BrowserLogger.click(this.loginPage.loginButton.toString());
        await this.loginPage.loginButton.click();
        this.logInfo('clickLogin', 'Login button clicked');
    }

    public async verifyLoginSuccess(): Promise<void> {
        await WaitUtils.waitForURL(this.page, /dashboard/, ConfigReader.config.timeout);
        Assertion.verifyTrue(this.page.url().includes('/dashboard'), 'Login did not navigate to dashboard');
        this.logInfo('verifyLoginSuccess', 'Login success verified');
    }
}
