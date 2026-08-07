import { Page } from '@playwright/test';
import { ScreenshotReporter } from './ScreenshotReporter';
import { VideoReporter } from './VideoReporter';
import { AttachmentManager } from './AttachmentManager';
import { TimeUtils } from '../../../UtilityLibrary/timeUtils';
import { Logger } from '../../../UtilityLibrary/logger';

export class FailureReporter {
    public static async report(page: Page, scenarioName: string, error?: Error, includeVideo = true): Promise<void> {
        try {
            const screenshotPath = await ScreenshotReporter.capture(page, `failure_${scenarioName}`);
            if (includeVideo) {
                const video = page.video();
                if (video) {
                    await VideoReporter.attachVideoArtifact(video, scenarioName);
                }
            }
            AttachmentManager.attachText('failure_error', error?.message || 'Unknown failure');
            AttachmentManager.attachText('failure_context', JSON.stringify({
                scenario: scenarioName,
                timestamp: TimeUtils.timestamp(),
                pageUrl: page.url(),
                browser: page.context().browser()?.browserType().name() || 'unknown'
            }, null, 2));
            Logger.error('FailureReporter', `Captured failure details for ${scenarioName}: ${screenshotPath}`);
        } catch (reportingError) {
            Logger.error('FailureReporter', `Unable to capture failure artifacts: ${reportingError}`);
        }
    }
}
