import fs from 'fs';
import path from 'path';

export class FileUtils {
    public static ensureDirectory(directory: string): void {
        if (!fs.existsSync(directory)) {
            fs.mkdirSync(directory, { recursive: true });
        }
    }

    public static resolvePath(relativePath: string): string {
        return path.resolve(process.cwd(), relativePath);
    }

    public static readFile(relativePath: string): string {
        const fullPath = FileUtils.resolvePath(relativePath);
        return fs.readFileSync(fullPath, 'utf8');
    }

    public static readFileAsBuffer(relativePath: string): Buffer {
        const fullPath = FileUtils.resolvePath(relativePath);
        return fs.readFileSync(fullPath);
    }
}
