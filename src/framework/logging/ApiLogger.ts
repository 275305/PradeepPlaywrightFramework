import { LoggerManager } from './LoggerManager';

export class ApiLogger {
    public static request(method: string, url: string, headers?: Record<string, string>, body?: unknown): void {
        LoggerManager.info(`API Request ${method} ${url}`);
        LoggerManager.info(`API Headers ${JSON.stringify(headers || {})}`, 'ApiLogger');
        LoggerManager.info(`API Payload ${JSON.stringify(body || {})}`, 'ApiLogger');
    }

    public static response(method: string, url: string, status: number, durationMs?: number): void {
        const suffix = durationMs === undefined ? '' : ` (${durationMs}ms)`;
        LoggerManager.info(`API Response ${method} ${url} => ${status}${suffix}`, 'ApiLogger');
    }
}
