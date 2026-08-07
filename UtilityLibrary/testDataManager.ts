import fs from 'fs';
import { parse as parseCsv } from 'csv-parse/sync';
import { JsonUtils } from './jsonUtils';
import { FileUtils } from './fileUtils';
import { RandomUtils } from './randomUtils';

export class TestDataManager {
    private static cache = new Map<string, unknown>();

    public static readJson<T>(relativePath: string): T {
        const resolved = FileUtils.resolvePath(relativePath);
        if (this.cache.has(resolved)) {
            return this.cache.get(resolved) as T;
        }

        const data = JsonUtils.readJsonFile<T>(resolved);
        this.cache.set(resolved, data);
        return data;
    }

    public static readCsv(relativePath: string): Record<string, string>[] {
        const resolved = FileUtils.resolvePath(relativePath);
        if (!fs.existsSync(resolved)) {
            throw new Error(`CSV file not found: ${resolved}`);
        }

        const content = fs.readFileSync(resolved, 'utf8');
        return parseCsv(content, {
            columns: true,
            skip_empty_lines: true
        }) as Record<string, string>[];
    }

    public static readExcel(relativePath: string): Buffer {
        return FileUtils.readFileAsBuffer(relativePath);
    }

    public static randomName(): string {
        return RandomUtils.firstName();
    }

    public static randomEmail(): string {
        return RandomUtils.email();
    }

    public static getEnvironmentData<T>(fileName: string): T {
        return JsonUtils.readJsonFile<T>(FileUtils.resolvePath(fileName));
    }
}
