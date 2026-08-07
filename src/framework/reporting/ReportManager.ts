import fs from 'fs';
import path from 'path';
import { readFileSync } from 'fs';
import { FileUtils } from '../../../UtilityLibrary/fileUtils';
import { TimeUtils } from '../../../UtilityLibrary/timeUtils';
import { EnvironmentUtils } from '../../../UtilityLibrary/environmentUtils';
import { ConfigReader } from '../../../config/configReader';

export interface ExecutionSummary {
    executionDate: string;
    executionTime: string;
    browser: string;
    environment: string;
    os: string;
    nodeVersion: string;
    playwrightVersion: string;
    totalScenarios: number;
    passed: number;
    failed: number;
    skipped: number;
    durationMs: number;
    featureCount: number;
    scenarioCount: number;
    stepCount: number;
    retryCount: number;
}

export class ReportManager {
    private readonly summary: ExecutionSummary;

    constructor() {
        this.summary = {
            executionDate: new Date().toISOString(),
            executionTime: TimeUtils.timestamp('yyyy-MM-dd HH:mm:ss'),
            browser: ConfigReader.config.browser,
            environment: ConfigReader.config.environment,
            os: process.platform,
            nodeVersion: process.version,
            playwrightVersion: JSON.parse(readFileSync(require.resolve('playwright/package.json'), 'utf8')).version,
            totalScenarios: 0,
            passed: 0,
            failed: 0,
            skipped: 0,
            durationMs: 0,
            featureCount: 0,
            scenarioCount: 0,
            stepCount: 0,
            retryCount: 0
        };
    }

    public updateScenarioCounts(passed: number, failed: number, skipped: number): void {
        this.summary.passed = passed;
        this.summary.failed = failed;
        this.summary.skipped = skipped;
        this.summary.totalScenarios = passed + failed + skipped;
    }

    public updateExecutionDetails(details: Partial<ExecutionSummary>): void {
        Object.assign(this.summary, details);
    }

    public generateSummary(): ExecutionSummary {
        return { ...this.summary };
    }

    public writeSummaryFile(outputDir = 'execution-summary'): void {
        const resolvedDir = FileUtils.resolvePath(outputDir);
        FileUtils.ensureDirectory(resolvedDir);
        const jsonOutputPath = path.join(resolvedDir, 'execution-summary.json');
        const htmlOutputPath = path.join(resolvedDir, 'execution-summary.html');
        const summary = this.generateSummary();
        fs.writeFileSync(jsonOutputPath, JSON.stringify(summary, null, 2));
        const html = `<!doctype html><html><head><meta charset="utf-8" /><title>Execution Summary</title></head><body><h1>Execution Summary</h1><pre>${JSON.stringify(summary, null, 2)}</pre></body></html>`;
        fs.writeFileSync(htmlOutputPath, html);
    }

    public getEnvironmentDetails(): Record<string, string> {
        return {
            environment: EnvironmentUtils.getEnvironment(),
            baseUrl: ConfigReader.config.baseUrl,
            browser: ConfigReader.config.browser,
            headless: String(ConfigReader.config.headless)
        };
    }
}
