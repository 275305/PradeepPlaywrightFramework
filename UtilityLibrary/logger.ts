import fs from 'fs';
import path from 'path';
import { format } from 'date-fns';

export class Logger {
    private static logDirectory = path.resolve(process.cwd(), 'logs');
    private static logFile = path.join(Logger.logDirectory, 'execution.log');

    private static formatMessage(level: string, method: string, message: string, scenario?: string): string {
        const timestamp = format(new Date(), 'yyyy-MM-dd HH:mm:ss.SSS');
        const scenarioPart = scenario ? `[${scenario}]` : '';
        return `${timestamp} ${level} ${scenarioPart} [${method}] ${message}`;
    }

    private static ensureDirectory(): void {
        if (!fs.existsSync(Logger.logDirectory)) {
            fs.mkdirSync(Logger.logDirectory, { recursive: true });
        }
    }

    private static write(level: string, method: string, message: string, scenario?: string): void {
        Logger.ensureDirectory();
        const formatted = Logger.formatMessage(level, method, message, scenario);
        process.stdout.write(`${formatted}\n`);
        fs.appendFileSync(Logger.logFile, `${formatted}\n`);
    }

    public static info(method: string, message: string, scenario?: string): void {
        Logger.write('INFO', method, message, scenario);
    }

    public static warn(method: string, message: string, scenario?: string): void {
        Logger.write('WARN', method, message, scenario);
    }

    public static error(method: string, message: string, scenario?: string): void {
        Logger.write('ERROR', method, message, scenario);
    }

    public static debug(method: string, message: string, scenario?: string): void {
        Logger.write('DEBUG', method, message, scenario);
    }
}
