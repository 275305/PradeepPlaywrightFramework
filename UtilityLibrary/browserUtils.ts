import { BrowserContext, Locator, Page } from '@playwright/test';

export class BrowserUtils {
    public static async openNewTab(context: BrowserContext): Promise<Page> {
        return context.newPage();
    }

    public static async switchToTab(page: Page, index: number): Promise<Page> {
        const contexts = page.context().pages();
        if (index < 0 || index >= contexts.length) {
            throw new Error(`Tab index out of bounds: ${index}`);
        }
        return contexts[index];
    }

    public static async closeTab(page: Page): Promise<void> {
        await page.close();
    }

    public static async maximize(page: Page): Promise<void> {
        await page.setViewportSize({ width: 1920, height: 1080 });
    }

    public static async setCookies(page: Page, cookies: Parameters<BrowserContext['addCookies']>[0]): Promise<void> {
        await page.context().addCookies(cookies);
    }

    public static async getCookies(page: Page): Promise<import('@playwright/test').Cookie[]> {
        return page.context().cookies();
    }

    public static async clearCookies(page: Page): Promise<void> {
        await page.context().clearCookies();
    }

    public static async setLocalStorage(page: Page, key: string, value: string): Promise<void> {
        await page.evaluate(([storageKey, storageValue]) => {
            localStorage.setItem(storageKey, storageValue);
        }, [key, value]);
    }

    public static async getLocalStorage(page: Page, key: string): Promise<string | null> {
        return page.evaluate((storageKey) => localStorage.getItem(storageKey), key);
    }

    public static async setSessionStorage(page: Page, key: string, value: string): Promise<void> {
        await page.evaluate(([storageKey, storageValue]) => {
            sessionStorage.setItem(storageKey, storageValue);
        }, [key, value]);
    }

    public static async getSessionStorage(page: Page, key: string): Promise<string | null> {
        return page.evaluate((storageKey) => sessionStorage.getItem(storageKey), key);
    }

    public static async clearStorage(page: Page): Promise<void> {
        await page.evaluate(() => {
            localStorage.clear();
            sessionStorage.clear();
        });
    }

    public static async clickAndWaitForNewTab(page: Page, locator: Locator): Promise<Page> {
        const [newPage] = await Promise.all([
            page.context().waitForEvent('page'),
            locator.click()
        ]);
        await newPage.waitForLoadState();
        return newPage;
    }
}
