import { Page } from '@playwright/test';
import { ConfigReader } from '../config/configReader';
import { FrameworkException } from '../UtilityLibrary/errors';
import { RetryUtils } from '../UtilityLibrary/retryUtils';
import { LoggerManager } from '../src/framework/logging/LoggerManager';
import { PerformanceLogger } from '../src/framework/logging/PerformanceLogger';
import { AttachmentManager } from '../src/framework/reporting/AttachmentManager';

export abstract class BaseAction {
    protected readonly page: Page;
    private readonly contextName: string;

    constructor(page: Page, contextName: string) {
        this.page = page;
        this.contextName = contextName;
    }

    protected logInfo(method: string, message: string): void {
        LoggerManager.info(`${this.contextName}.${method}: ${message}`, 'BaseAction');
    }

    protected logDebug(method: string, message: string): void {
        LoggerManager.debug(`${this.contextName}.${method}: ${message}`, 'BaseAction');
    }

    protected logError(method: string, message: string): void {
        LoggerManager.error(`${this.contextName}.${method}: ${message}`, 'BaseAction');
    }

    protected async executeWithRetry<T>(method: string, operation: () => Promise<T>, details?: string): Promise<T> {
        const retries = Math.max(1, ConfigReader.config.retry);
        const startedAt = Date.now();
        try {
            const result = await RetryUtils.retry(operation, retries, 250);
            PerformanceLogger.measure(`${this.contextName}.${method}`, Date.now() - startedAt);
            this.logInfo(method, `${details ?? 'completed'} (retries=${retries})`);
            return result;
        } catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            PerformanceLogger.measure(`${this.contextName}.${method}`, Date.now() - startedAt);
            this.logError(method, `${details ?? 'operation'} failed: ${message}`);
            AttachmentManager.attachText(`${this.contextName}_${method}_failure`, message);
            throw new FrameworkException(`${this.contextName}.${method} failed: ${message}`);
        }
    }
}
