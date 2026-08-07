import { Logger } from '../../../UtilityLibrary/logger';
import { LogFormatter } from './LogFormatter';
import { LogLevel } from '../../../UtilityLibrary/enums';

export class LoggerManager {
    public static info(message: string, method = 'LoggerManager'): void {
        Logger.info(method, message);
    }

    public static debug(message: string, method = 'LoggerManager'): void {
        Logger.debug(method, message);
    }

    public static warn(message: string, method = 'LoggerManager'): void {
        Logger.warn(method, message);
    }

    public static error(message: string, method = 'LoggerManager'): void {
        Logger.error(method, message);
    }

    public static trace(message: string, method = 'LoggerManager'): void {
        Logger.debug(method, `TRACE ${message}`);
    }

    public static success(message: string, method = 'LoggerManager'): void {
        Logger.info(method, `SUCCESS ${message}`);
    }

    public static step(message: string, method = 'LoggerManager'): void {
        Logger.info(method, `STEP ${message}`);
    }

    public static start(message: string, method = 'LoggerManager'): void {
        Logger.info(method, `START ${message}`);
    }

    public static end(message: string, method = 'LoggerManager'): void {
        Logger.info(method, `END ${message}`);
    }

    public static log(level: LogLevel, message: string, method = 'LoggerManager'): void {
        switch (level) {
            case LogLevel.INFO: Logger.info(method, message); break;
            case LogLevel.DEBUG: Logger.debug(method, message); break;
            case LogLevel.WARN: Logger.warn(method, message); break;
            case LogLevel.ERROR: Logger.error(method, message); break;
            case LogLevel.STEP: Logger.info(method, `STEP ${message}`); break;
            case LogLevel.PASS: Logger.info(method, `PASS ${message}`); break;
            case LogLevel.FAIL: Logger.error(method, `FAIL ${message}`); break;
            default: Logger.info(method, message);
        }
    }

    public static format(message: string): string {
        return LogFormatter.format(message);
    }
}
