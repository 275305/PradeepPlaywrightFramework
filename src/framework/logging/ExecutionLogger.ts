import { LoggerManager } from './LoggerManager';

export class ExecutionLogger {
    public static logExecutionStart(name: string): void {
        LoggerManager.start(`Execution started: ${name}`);
    }

    public static logExecutionEnd(name: string): void {
        LoggerManager.end(`Execution finished: ${name}`);
    }
}
