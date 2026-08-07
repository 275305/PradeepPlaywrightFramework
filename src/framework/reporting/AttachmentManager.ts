import fs from 'node:fs';
import path from 'node:path';
import { FileUtils } from '../../../UtilityLibrary/fileUtils';
import { AllureManager } from './AllureManager';

export class AttachmentManager {
    public static attachText(name: string, content: string): void {
        const filePath = this.writeTempFile(name, content, 'txt');
        AllureManager.attachment(name, fs.readFileSync(filePath, 'utf8'), 'text/plain');
    }

    public static attachJson(name: string, data: unknown): void {
        AllureManager.attachment(name, JSON.stringify(data, null, 2), 'application/json');
    }

    public static attachHtml(name: string, content: string): void {
        AllureManager.attachment(name, content, 'text/html');
    }

    public static attachCsv(name: string, content: string): void {
        AllureManager.attachment(name, content, 'text/csv');
    }

    public static attachScreenshot(name: string, filePath: string): void {
        this.attachFileAsBase64(name, filePath, 'image/png');
    }

    public static attachTrace(name: string, filePath: string): void {
        this.attachFileAsBase64(name, filePath, 'application/zip');
    }

    public static attachVideo(name: string, filePath: string): void {
        this.attachFileAsBase64(name, filePath, 'video/webm');
    }

    private static writeTempFile(name: string, content: string, ext: string): string {
        const dir = path.resolve(process.cwd(), 'reports', 'attachments');
        FileUtils.ensureDirectory(dir);
        const filePath = path.join(dir, `${name.replace(/[^a-zA-Z0-9-_]/g, '_')}.${ext}`);
        fs.writeFileSync(filePath, content, 'utf8');
        return filePath;
    }

    private static attachFileAsBase64(name: string, filePath: string, type: string): void {
        AllureManager.attachment(name, fs.readFileSync(filePath).toString('base64'), type);
    }
}
