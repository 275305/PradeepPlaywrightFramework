import fs from 'fs';
import path from 'path';

export class ExcelUtils {
    public static readExcelFile(filePath: string): Buffer {
        const resolved = path.resolve(process.cwd(), filePath);
        if (!fs.existsSync(resolved)) {
            throw new Error(`Excel file not found: ${resolved}`);
        }

        return fs.readFileSync(resolved);
    }
}
