import fs from 'node:fs';
import path from 'node:path';
import { Video } from '@playwright/test';
import { FileUtils } from '../../../UtilityLibrary/fileUtils';
import { AttachmentManager } from './AttachmentManager';

export class VideoReporter {
    public static async attachVideoArtifact(video: Video, name: string): Promise<void> {
        const destination = this.resolveDestination(name);
        await video.saveAs(destination);
        if (fs.existsSync(destination)) {
            AttachmentManager.attachVideo(`${name}_video`, destination);
        }
    }

    public static async deleteVideoArtifact(video: Video): Promise<void> {
        await video.delete();
    }

    private static resolveDestination(name: string): string {
        const outputDir = path.resolve(process.cwd(), 'reports', 'videos');
        FileUtils.ensureDirectory(outputDir);
        return path.join(outputDir, `${name.replace(/[^a-zA-Z0-9-_]/g, '_')}.webm`);
    }
}
