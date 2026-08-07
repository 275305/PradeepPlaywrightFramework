import path from 'node:path';
import { Page } from '@playwright/test';
import { FileUtils } from './fileUtils';
import { TimeUtils } from './timeUtils';

export class ScreenshotManager {
    public static async capture(page: Page, prefix: string): Promise<string> {
        const timestamp = TimeUtils.timestamp('yyyyMMdd_HHmmss');
        const sanitized = prefix.replace(/[^a-zA-Z0-9-_]/g, '_');
        const fileName = `${sanitized}_${timestamp}.png`;
        const screenshotDir = path.resolve(process.cwd(), 'screenshots');
        FileUtils.ensureDirectory(screenshotDir);
        const screenshotPath = path.join(screenshotDir, fileName);
        await page.screenshot({ path: screenshotPath, fullPage: true });
        return screenshotPath;
    }
}
