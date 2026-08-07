import fs from 'fs';
import path from 'path';

export class JsonUtils {
    public static readJsonFile<T>(filePath: string): T {
        const resolved = path.resolve(process.cwd(), filePath);
        if (!fs.existsSync(resolved)) {
            throw new Error(`JSON file does not exist at path: ${resolved}`);
        }
        const content = fs.readFileSync(resolved, 'utf8');
        return JSON.parse(content) as T;
    }

    public static writeJsonFile<T>(filePath: string, data: T): void {
        const resolved = path.resolve(process.cwd(), filePath);
        fs.writeFileSync(resolved, JSON.stringify(data, null, 2), 'utf8');
    }
}
