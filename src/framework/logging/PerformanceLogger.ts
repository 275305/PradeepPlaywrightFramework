import { LoggerManager } from './LoggerManager';

export class PerformanceLogger {
    public static measure(name: string, durationMs: number): void {
        LoggerManager.info(`Performance ${name}: ${durationMs}ms`);
    }
}
