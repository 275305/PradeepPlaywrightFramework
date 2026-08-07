import path from 'path';
import { Page } from '@playwright/test';
import { FileUtils } from './fileUtils';

export class ScreenshotUtils {
    public static async capture(page: Page, name: string): Promise<string> {
        FileUtils.ensureDirectory(path.resolve(process.cwd(), 'screenshots'));
        const sanitized = name.replace(/[^a-zA-Z0-9-_]/g, '_');
        const filePath = path.resolve(process.cwd(), 'screenshots', `${sanitized}.png`);
        await page.screenshot({ path: filePath, fullPage: true });
        return filePath;
    }
}
