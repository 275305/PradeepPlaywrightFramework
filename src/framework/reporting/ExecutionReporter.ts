import { ReportManager } from './ReportManager';
import { EnvironmentReporter } from './EnvironmentReporter';

export class ExecutionReporter {
    public static generateFromReportManager(reportManager: ReportManager, summaryOutputDir = 'execution-summary', environmentOutputDir = 'reports'): void {
        reportManager.writeSummaryFile(summaryOutputDir);
        EnvironmentReporter.generateEnvironmentFiles(environmentOutputDir);
    }

    public static generate(): void {
        const reportManager = new ReportManager();
        this.generateFromReportManager(reportManager);
    }
}
