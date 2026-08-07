import { defineConfig, devices } from '@playwright/test';
import { ConfigReader } from './config/configReader';

const videoEnabled = process.env.VIDEO_ENABLED !== 'false';
const traceEnabled = process.env.TRACE_ENABLED !== 'false';

export default defineConfig({
    testDir: './test',
    timeout: ConfigReader.config.timeout,
    expect: {
        timeout: Math.min(ConfigReader.config.timeout, 10000)
    },
    retries: ConfigReader.config.retry,
    workers: ConfigReader.config.parallelWorkers,
    fullyParallel: ConfigReader.config.parallelWorkers > 1,
    reporter: [
        ['list'],
        ['html', { outputFolder: 'playwright-report', open: 'never' }],
        ['allure-playwright']
    ],
    use: {
        actionTimeout: 0,
        navigationTimeout: ConfigReader.config.timeout,
        baseURL: ConfigReader.config.baseUrl,
        headless: ConfigReader.config.headless,
        screenshot: 'only-on-failure',
        video: videoEnabled ? 'retain-on-failure' : 'off',
        trace: traceEnabled ? 'on-first-retry' : 'off',
        viewport: { width: 1280, height: 720 },
        ignoreHTTPSErrors: true,
        launchOptions: {
            args: ['--disable-dev-shm-usage', '--no-sandbox']
        }
    },
    projects: [
        {
            name: 'chromium',
            use: { ...devices['Desktop Chrome'] }
        },
        {
            name: 'firefox',
            use: { ...devices['Desktop Firefox'] }
        },
        {
            name: 'webkit',
            use: { ...devices['Desktop Safari'] }
        },
        {
            name: 'chrome',
            use: { channel: 'chrome', ...devices['Desktop Chrome'] }
        },
        {
            name: 'msedge',
            use: { channel: 'msedge', ...devices['Desktop Edge'] }
        }
    ],
    outputDir: 'test-results/'
});
