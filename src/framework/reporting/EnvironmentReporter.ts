import fs from 'fs';
import path from 'path';
import { FileUtils } from '../../../UtilityLibrary/fileUtils';
import { ConfigReader } from '../../../config/configReader';

export class EnvironmentReporter {
    public static generateEnvironmentFiles(outputDir = 'reports'): void {
        const resolvedDir = FileUtils.resolvePath(outputDir);
        FileUtils.ensureDirectory(resolvedDir);

        const environmentProperties = [
            `environment=${ConfigReader.config.environment}`,
            `browser=${ConfigReader.config.browser}`,
            `baseUrl=${ConfigReader.config.baseUrl}`,
            `headless=${ConfigReader.config.headless}`,
            `timeout=${ConfigReader.config.timeout}`
        ].join('\n');

        fs.writeFileSync(path.join(resolvedDir, 'environment.properties'), environmentProperties);
        fs.writeFileSync(path.join(resolvedDir, 'executor.json'), JSON.stringify({
            name: 'Playwright Cucumber Framework',
            type: 'framework',
            environment: ConfigReader.config.environment,
            browser: ConfigReader.config.browser
        }, null, 2));
        fs.writeFileSync(path.join(resolvedDir, 'categories.json'), JSON.stringify([
            { name: 'Failed UI tests', matchedStatuses: ['failed'] }
        ], null, 2));
    }
}
