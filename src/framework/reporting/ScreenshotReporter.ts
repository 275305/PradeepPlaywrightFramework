import { Page } from '@playwright/test';
import { ScreenshotManager } from '../../../UtilityLibrary/screenshotManager';
import { AttachmentManager } from './AttachmentManager';

export class ScreenshotReporter {
    public static async capture(page: Page, name: string): Promise<string> {
        const screenshotPath = await ScreenshotManager.capture(page, name);
        AttachmentManager.attachScreenshot(`${name}_screenshot`, screenshotPath);
        return screenshotPath;
    }
}
