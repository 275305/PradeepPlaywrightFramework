import path from 'path';

export class PathUtils {
    public static resolve(relativePath: string): string {
        return path.resolve(process.cwd(), relativePath);
    }

    public static join(...paths: string[]): string {
        return path.join(...paths);
    }

    public static normalize(filePath: string): string {
        return path.normalize(filePath);
    }

    public static basename(filePath: string): string {
        return path.basename(filePath);
    }

    public static dirname(filePath: string): string {
        return path.dirname(filePath);
    }
}
