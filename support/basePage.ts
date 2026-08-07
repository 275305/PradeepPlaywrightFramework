import path from 'node:path';
import { Locator, Page, Keyboard } from '@playwright/test';
import { ConfigReader } from '../config/configReader';
import { FileUtils } from '../UtilityLibrary/fileUtils';
import { FrameworkException } from '../UtilityLibrary/errors';
import { RetryUtils } from '../UtilityLibrary/retryUtils';
import { LoggerManager } from '../src/framework/logging/LoggerManager';
import { BrowserLogger } from '../src/framework/logging/BrowserLogger';
import { PerformanceLogger } from '../src/framework/logging/PerformanceLogger';
import { AttachmentManager } from '../src/framework/reporting/AttachmentManager';

export class BasePage {
    protected readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    private getRetryCount(): number {
        return Math.max(1, ConfigReader.config.retry);
    }

    private async executeWithRetry(actionName: string, operation: () => Promise<void>, details?: string): Promise<void> {
        const startedAt = Date.now();
        try {
            await RetryUtils.retry(operation, this.getRetryCount(), 250);
            PerformanceLogger.measure(`BasePage.${actionName}`, Date.now() - startedAt);
            const completedMessage = details ? `${actionName} completed: ${details}` : `${actionName} completed`;
            LoggerManager.info(completedMessage, 'BasePage');
        } catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            PerformanceLogger.measure(`BasePage.${actionName}`, Date.now() - startedAt);
            LoggerManager.error(`${actionName} failed: ${message}`, 'BasePage');
            AttachmentManager.attachText(`${actionName}_failure`, message);
            throw new FrameworkException(`${actionName} failed: ${message}`);
        }
    }

    public async click(locator: Locator, options?: Parameters<Locator['click']>[0]): Promise<void> {
        BrowserLogger.click(locator.toString());
        await this.executeWithRetry('click', async () => {
            await locator.click(options);
        }, 'locator click');
    }

    public async fill(locator: Locator, text: string): Promise<void> {
        BrowserLogger.fill(locator.toString());
        await this.executeWithRetry('fill', async () => {
            await locator.fill(text);
        }, `text=${text}`);
    }

    public async type(locator: Locator, text: string): Promise<void> {
        await this.executeWithRetry('type', async () => {
            await locator.pressSequentially(text);
        }, `text=${text}`);
    }

    public async clear(locator: Locator): Promise<void> {
        await this.fill(locator, '');
    }

    public async hover(locator: Locator): Promise<void> {
        await this.executeWithRetry('hover', async () => {
            await locator.hover();
        }, 'locator hover');
    }

    public async doubleClick(locator: Locator): Promise<void> {
        await this.executeWithRetry('doubleClick', async () => {
            await locator.dblclick();
        }, 'double click');
    }

    public async rightClick(locator: Locator): Promise<void> {
        await this.executeWithRetry('rightClick', async () => {
            await locator.click({ button: 'right' });
        }, 'right click');
    }

    public async press(locator: Locator, key: string): Promise<void> {
        await this.executeWithRetry('press', async () => {
            await locator.press(key);
        }, `key=${key}`);
    }

    public async upload(locator: Locator, filePath: string): Promise<void> {
        await this.executeWithRetry('upload', async () => {
            await locator.setInputFiles(filePath);
        }, `file=${filePath}`);
    }

    public async scrollIntoView(locator: Locator): Promise<void> {
        await this.executeWithRetry('scrollIntoView', async () => {
            await locator.scrollIntoViewIfNeeded();
        }, 'scroll into view');
    }

    public async scrollToBottom(): Promise<void> {
        await this.executeWithRetry('scrollToBottom', async () => {
            await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
        }, 'scroll to bottom');
    }

    public async scrollToTop(): Promise<void> {
        await this.executeWithRetry('scrollToTop', async () => {
            await this.page.evaluate(() => window.scrollTo(0, 0));
        }, 'scroll to top');
    }

    public async wait(ms: number): Promise<void> {
        await this.executeWithRetry('wait', async () => {
            await this.page.waitForTimeout(ms);
        }, `ms=${ms}`);
    }

    public async download(locator: Locator, filePath?: string): Promise<void> {
        const resolvedPath = filePath ? path.resolve(process.cwd(), filePath) : path.resolve(process.cwd(), 'downloads', 'downloaded-file');
        FileUtils.ensureDirectory(path.dirname(resolvedPath));
        await this.executeWithRetry('download', async () => {
            const [download] = await Promise.all([this.page.waitForEvent('download'), locator.click()]);
            await download.saveAs(resolvedPath);
        }, `file=${resolvedPath}`);
    }

    public async isVisible(locator: Locator): Promise<boolean> {
        return locator.isVisible();
    }

    public async isEnabled(locator: Locator): Promise<boolean> {
        return locator.isEnabled();
    }

    public async isChecked(locator: Locator): Promise<boolean> {
        return locator.isChecked();
    }

    public async getText(locator: Locator): Promise<string> {
        const text = await locator.textContent();
        return text ?? '';
    }

    public async getAttribute(locator: Locator, name: string): Promise<string | null> {
        return locator.getAttribute(name);
    }

    public async selectDropdown(locator: Locator, value: string): Promise<void> {
        await this.executeWithRetry('selectDropdown', async () => {
            await locator.selectOption({ value });
        }, `value=${value}`);
    }

    public async dragDrop(source: Locator, target: Locator): Promise<void> {
        await this.executeWithRetry('dragDrop', async () => {
            await source.dragTo(target);
        }, 'drag and drop');
    }

    public async mouseHover(locator: Locator): Promise<void> {
        await this.hover(locator);
    }

    public async keyboardActions(callback: (keyboard: Keyboard) => Promise<void>): Promise<void> {
        await this.executeWithRetry('keyboardActions', async () => {
            await callback(this.page.keyboard);
        }, 'keyboard action');
    }

    public async takeScreenshot(path: string): Promise<void> {
        await this.executeWithRetry('takeScreenshot', async () => {
            await this.page.screenshot({ path, fullPage: true });
        }, `path=${path}`);
    }
}
