import { Locator } from '@playwright/test';
import { FileUtils } from './fileUtils';

export class UploadManager {
    public static async uploadFile(locator: Locator, relativeFilePath: string): Promise<void> {
        const filePath = FileUtils.resolvePath(relativeFilePath);
        await locator.setInputFiles(filePath);
    }
}
