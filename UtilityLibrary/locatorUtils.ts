import { Locator, Page } from '@playwright/test';

export class LocatorUtils {
    public static byTestId(page: Page, testId: string): Locator {
        return page.locator(`[data-testid="${testId}"]`);
    }

    public static byText(page: Page, text: string): Locator {
        return page.locator(`text=${text}`);
    }

    public static byXPath(page: Page, xpath: string): Locator {
        return page.locator(`xpath=${xpath}`);
    }

    public static byCss(page: Page, selector: string): Locator {
        return page.locator(selector);
    }

    public static async exists(locator: Locator, timeout = 5000): Promise<boolean> {
        try {
            await locator.waitFor({ state: 'attached', timeout });
            return true;
        } catch {
            return false;
        }
    }
}
