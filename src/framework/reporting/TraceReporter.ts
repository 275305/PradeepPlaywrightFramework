import fs from 'fs';
import path from 'path';
import { BrowserContext } from '@playwright/test';
import { FileUtils } from '../../../UtilityLibrary/fileUtils';
import { AttachmentManager } from './AttachmentManager';

export class TraceReporter {
    public static async saveTrace(context: BrowserContext | undefined, name: string): Promise<string | undefined> {
        if (!context) {
            return undefined;
        }

        const outputDir = path.resolve(process.cwd(), 'reports', 'traces');
        FileUtils.ensureDirectory(outputDir);
        const filePath = path.join(outputDir, `${name.replace(/[^a-zA-Z0-9-_]/g, '_')}.zip`);
        await context.tracing.stop({ path: filePath });
        if (fs.existsSync(filePath)) {
            AttachmentManager.attachTrace(`${name}_trace`, filePath);
        }
        return filePath;
    }
}
