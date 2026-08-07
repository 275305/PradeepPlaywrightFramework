import { chromium, firefox, webkit, Browser, BrowserContext, Page, LaunchOptions } from 'playwright';
import { ConfigReader } from '../config/configReader';
import { Logger } from '../UtilityLibrary/logger';

export class BrowserFactory {
    private static isVideoEnabled(): boolean {
        const value = process.env.VIDEO_ENABLED;
        return value === undefined ? true : value.toLowerCase() === 'true';
    }

    public static async launchBrowser(): Promise<Browser> {
        const browserName = ConfigReader.config.browser;
        const options: LaunchOptions = {
            headless: ConfigReader.config.headless,
            timeout: ConfigReader.config.timeout,
            args: ['--disable-dev-shm-usage', '--no-sandbox']
        };

        Logger.info('BrowserFactory.launchBrowser', `Starting browser ${browserName}`);

        switch (browserName) {
            case 'firefox':
                return firefox.launch(options);
            case 'webkit':
                return webkit.launch(options);
            case 'chrome':
                return chromium.launch({ ...options, channel: 'chrome' });
            case 'msedge':
                return chromium.launch({ ...options, channel: 'msedge' });
            default:
                return chromium.launch(options);
        }
    }

    public static async createContext(browser: Browser): Promise<BrowserContext> {
        const contextOptions = {
            viewport: { width: 1280, height: 720 },
            ignoreHTTPSErrors: true,
            recordVideo: BrowserFactory.isVideoEnabled() ? { dir: 'videos' } : undefined
        };
        const context = await browser.newContext(contextOptions);
        Logger.info('BrowserFactory.createContext', 'Browser context created');
        return context;
    }

    public static async createPage(context: BrowserContext): Promise<Page> {
        const page = await context.newPage();
        page.setDefaultTimeout(ConfigReader.config.timeout);
        Logger.info('BrowserFactory.createPage', 'New page created');
        return page;
    }
}
