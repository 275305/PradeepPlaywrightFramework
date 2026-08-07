import { LoggerManager } from './LoggerManager';

export class BrowserLogger {
    public static navigation(url: string): void {
        LoggerManager.info(`Navigation to ${url}`);
    }

    public static click(locator: string): void {
        LoggerManager.step(`Click on ${locator}`);
    }

    public static fill(locator: string): void {
        LoggerManager.step(`Fill ${locator}`);
    }
}
