import path from 'path';
import { Download } from '@playwright/test';
import { FileUtils } from './fileUtils';

export class DownloadManager {
    public static async save(download: Download, directory = 'downloads'): Promise<string> {
        const targetDirectory = path.resolve(process.cwd(), directory);
        FileUtils.ensureDirectory(targetDirectory);
        const suggestedFilename = download.suggestedFilename();
        const targetPath = path.join(targetDirectory, suggestedFilename);
        await download.saveAs(targetPath);
        return targetPath;
    }
}
