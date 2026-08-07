import { Browser, BrowserContext, Page } from '@playwright/test';
import { BrowserFactory } from '../support/browserFactory';
import { Logger } from '../UtilityLibrary/logger';
import { LoggerManager } from '../src/framework/logging/LoggerManager';

export class BrowserFixture {
    public browser?: Browser;
    public context?: BrowserContext;
    public page?: Page;

    public async initializeBrowser(): Promise<void> {
        if (this.browser) {
            return;
        }

        LoggerManager.start('Browser launch', 'BrowserFixture');
        this.browser = await BrowserFactory.launchBrowser();
        LoggerManager.end('Browser launch completed', 'BrowserFixture');
    }

    public async createScenarioSession(): Promise<void> {
        if (!this.browser) {
            await this.initializeBrowser();
        }

        if (!this.browser) {
            throw new Error('Browser is not initialized');
        }

        LoggerManager.start('Scenario session initialization', 'BrowserFixture');
        this.context = await BrowserFactory.createContext(this.browser);
        this.page = await BrowserFactory.createPage(this.context);
        LoggerManager.end('Scenario session initialization completed', 'BrowserFixture');
    }

    public async disposeScenarioSession(): Promise<void> {
        LoggerManager.start('Scenario session disposal', 'BrowserFixture');
        await this.context?.close();
        this.context = undefined;
        this.page = undefined;
        LoggerManager.end('Scenario session disposal completed', 'BrowserFixture');
    }

    public async initialize(): Promise<void> {
        LoggerManager.start('Browser fixture initialization', 'BrowserFixture');
        await this.initializeBrowser();
        await this.createScenarioSession();
        Logger.info('BrowserFixture.initialize', 'Browser fixture initialized');
        LoggerManager.end('Browser fixture initialization completed', 'BrowserFixture');
    }

    public async dispose(): Promise<void> {
        LoggerManager.start('Browser fixture disposal', 'BrowserFixture');
        await this.disposeScenarioSession();
        await this.browser?.close();
        this.browser = undefined;
        Logger.info('BrowserFixture.dispose', 'Browser fixture disposed');
        LoggerManager.end('Browser fixture disposal completed', 'BrowserFixture');
    }
}
