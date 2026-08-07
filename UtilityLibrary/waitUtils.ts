import { Locator, Page, expect } from '@playwright/test';
import { ConfigReader } from '../config/configReader';

export class WaitUtils {
    private static getDefaultTimeout(): number {
        return ConfigReader.config.timeout;
    }

    public static async waitForVisible(locator: Locator, timeout?: number): Promise<void> {
        await locator.waitFor({ state: 'visible', timeout: timeout ?? this.getDefaultTimeout() });
    }

    public static async waitForHidden(locator: Locator, timeout?: number): Promise<void> {
        await locator.waitFor({ state: 'hidden', timeout: timeout ?? this.getDefaultTimeout() });
    }

    public static async waitForEnabled(locator: Locator, timeout?: number): Promise<void> {
        await expect(locator).toBeEnabled({ timeout: timeout ?? this.getDefaultTimeout() });
    }

    public static async waitForURL(page: Page, url: string | RegExp, timeout?: number): Promise<void> {
        await page.waitForURL(url, { timeout: timeout ?? this.getDefaultTimeout() });
    }

    public static async waitForLoadState(page: Page, state: 'load' | 'domcontentloaded' | 'networkidle' = 'load', timeout?: number): Promise<void> {
        await page.waitForLoadState(state, { timeout: timeout ?? this.getDefaultTimeout() });
    }

    public static async waitForNetworkIdle(page: Page, timeout?: number): Promise<void> {
        await page.waitForLoadState('networkidle', { timeout: timeout ?? this.getDefaultTimeout() });
    }

    public static async waitForElementCount(locator: Locator, count: number, timeout?: number): Promise<void> {
        await expect(locator).toHaveCount(count, { timeout: timeout ?? this.getDefaultTimeout() });
    }

    public static async waitForText(locator: Locator, text: string, timeout?: number): Promise<void> {
        await expect(locator).toHaveText(text, { timeout: timeout ?? this.getDefaultTimeout() });
    }

    public static async waitForNavigation(page: Page, timeout?: number): Promise<void> {
        await page.waitForLoadState('load', { timeout: timeout ?? this.getDefaultTimeout() });
    }
}
