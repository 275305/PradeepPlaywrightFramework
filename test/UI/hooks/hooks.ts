import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { After, Before, BeforeAll, AfterAll, ITestCaseHookParameter, setDefaultTimeout } from '@cucumber/cucumber';
import { BrowserContext, Page, Video } from '@playwright/test';
import { BrowserFixture } from '../../../fixtures/browserFixture';
import { PageFixture } from '../../../fixtures/pageFixture';
import { ConfigReader } from '../../../config/configReader';
import { Logger } from '../../../UtilityLibrary/logger';
import { FrameworkWorld } from '../../../support/world';
import { FileUtils } from '../../../UtilityLibrary/fileUtils';
import { ReportManager } from '../../../src/framework/reporting/ReportManager';
import { AllureManager } from '../../../src/framework/reporting/AllureManager';
import { ExecutionReporter } from '../../../src/framework/reporting/ExecutionReporter';
import { FailureReporter } from '../../../src/framework/reporting/FailureReporter';
import { TraceReporter } from '../../../src/framework/reporting/TraceReporter';
import { VideoReporter } from '../../../src/framework/reporting/VideoReporter';
import { AttachmentManager } from '../../../src/framework/reporting/AttachmentManager';
import { ScreenshotReporter } from '../../../src/framework/reporting/ScreenshotReporter';
import { BrowserLogger } from '../../../src/framework/logging/BrowserLogger';
import { ExecutionLogger } from '../../../src/framework/logging/ExecutionLogger';
import { LoggerManager } from '../../../src/framework/logging/LoggerManager';
import { PerformanceLogger } from '../../../src/framework/logging/PerformanceLogger';

let browserFixture: BrowserFixture;
let pageFixture: PageFixture | undefined;
let server: http.Server | undefined;
let reportManager: ReportManager;
let passedScenarios = 0;
let failedScenarios = 0;
let skippedScenarios = 0;
let currentScenarioName = 'unknown';
let currentScenarioStart = Date.now();
let currentConsoleLogs: string[] = [];
let currentBrowserLogs: string[] = [];

const sanitizeName = (value: string): string => value.replace(/[^a-zA-Z0-9-_]/g, '_');

const isVideoEnabled = (): boolean => {
  const value = process.env.VIDEO_ENABLED;
  return value === undefined ? true : value.toLowerCase() === 'true';
};

const isTraceEnabled = (): boolean => {
  const value = process.env.TRACE_ENABLED;
  return value === undefined ? true : value.toLowerCase() === 'true';
};

const withTimeout = async <T>(operation: Promise<T>, timeoutMs: number, operationName: string): Promise<T | undefined> => {
  let timer: NodeJS.Timeout | undefined;
  try {
    return await Promise.race<T>([
      operation,
      new Promise<T>((_, reject) => {
        timer = setTimeout(() => reject(new Error(`${operationName} timed out after ${timeoutMs}ms`)), timeoutMs);
      })
    ]);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    Logger.warn('Hooks.withTimeout', `${operationName} skipped: ${message}`);
    return undefined;
  } finally {
    if (timer) {
      clearTimeout(timer);
    }
  }
};

const ensureExecutionDirectories = (): void => {
  const directories = ['reports', 'allure-results', 'allure-report', 'screenshots', 'videos', 'traces', 'logs', 'execution-summary', 'api'];
  for (const directory of directories) {
    FileUtils.ensureDirectory(path.resolve(process.cwd(), directory));
  }
};

const isPrimaryWorker = (): boolean => {
  const workerId = process.env.CUCUMBER_WORKER_ID ?? process.env.JEST_WORKER_ID ?? '0';
  return workerId === '0' || workerId === '1';
};

const attachScenarioLogs = async (sanitizedName: string, durationMs: number, status: string, scenarioPage?: Page): Promise<void> => {
  const consoleLogPath = path.resolve(process.cwd(), 'logs', `${sanitizedName}.console.log`);
  const browserLogPath = path.resolve(process.cwd(), 'logs', `${sanitizedName}.browser.log`);
  const pageSourcePath = path.resolve(process.cwd(), 'reports', 'page-source', `${sanitizedName}.html`);
  FileUtils.ensureDirectory(path.dirname(consoleLogPath));
  FileUtils.ensureDirectory(path.dirname(pageSourcePath));

  fs.writeFileSync(consoleLogPath, currentConsoleLogs.join('\n'));
  fs.writeFileSync(browserLogPath, currentBrowserLogs.join('\n'));

  if (scenarioPage) {
    const pageSource = await scenarioPage.content();
    fs.writeFileSync(pageSourcePath, pageSource);
    BrowserLogger.navigation(scenarioPage.url());
  }

  AttachmentManager.attachText(`${sanitizedName}_console_logs`, currentConsoleLogs.join('\n'));
  AttachmentManager.attachText(`${sanitizedName}_browser_logs`, currentBrowserLogs.join('\n'));
  AttachmentManager.attachJson(`${sanitizedName}_execution_timing`, { durationMs, status });
};

const updateScenarioCounters = (status: string): void => {
  if (status === 'FAILED' || status === 'UNKNOWN') {
    failedScenarios += 1;
    return;
  }

  if (status === 'PASSED') {
    passedScenarios += 1;
    return;
  }

  skippedScenarios += 1;
};

const captureFailureArtifacts = async (
  scenarioPage: Page | undefined,
  scenarioName: string,
  failure: Error | undefined,
  failureMessage: string | undefined,
  sanitizedName: string
): Promise<void> => {
  if (scenarioPage) {
    await FailureReporter.report(scenarioPage, scenarioName, failure, false);
  }

  if (failureMessage) {
    AttachmentManager.attachText(`${sanitizedName}_failure_reason`, failureMessage);
  }
};

const handleTraceArtifacts = async (scenarioContext: BrowserContext | undefined, sanitizedName: string, status: string): Promise<void> => {
  if (!scenarioContext) {
    return;
  }

  if (isTraceEnabled() && (status === 'FAILED' || status === 'UNKNOWN')) {
    const tracePath = await withTimeout(TraceReporter.saveTrace(scenarioContext, sanitizedName), 15000, 'trace capture');
    if (tracePath) {
      Logger.info('Hooks.After', `Trace saved to ${tracePath}`);
    }
    return;
  }

  await withTimeout(scenarioContext.tracing.stop(), 10000, 'trace stop');
};

const handleVideoArtifacts = async (scenarioVideo: Video | undefined, sanitizedName: string, status: string): Promise<void> => {
  if (!scenarioVideo) {
    return;
  }

  if (isVideoEnabled() && (status === 'FAILED' || status === 'UNKNOWN')) {
    await withTimeout(VideoReporter.attachVideoArtifact(scenarioVideo, sanitizedName), 15000, 'video attach');
    return;
  }

  await withTimeout(VideoReporter.deleteVideoArtifact(scenarioVideo), 10000, 'video cleanup');
};

// Increase default timeout for hooks and steps to 120 seconds
setDefaultTimeout(120000);

BeforeAll(async () => {
  ExecutionLogger.logExecutionStart('Cucumber UI execution');
  ensureExecutionDirectories();
  reportManager = new ReportManager();
  AllureManager.epic('PradeepGlobalPlaywrightFramework');
  AllureManager.feature('UI Automation');
  AllureManager.owner('Pradeep');
  AllureManager.severity('normal');
  AllureManager.tag('cucumber');
  AllureManager.tag('playwright');

  try {
    const base = new URL(ConfigReader.config.baseUrl);
    if (base.hostname === 'localhost' || base.hostname === '127.0.0.1') {
      if (!isPrimaryWorker()) {
        Logger.info('Hooks.BeforeAll', 'Skipping local server startup for secondary worker');
      } else {
        const port = Number(base.port) || 80;
        server = http.createServer((req, res) => {
          const url = req.url || '/';
          if (url.startsWith('/dashboard')) {
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(`<!doctype html><html><head><title>Dashboard</title></head><body><header><div class="dashboard-banner">Welcome</div></header></body></html>`);
            return;
          }

          res.writeHead(200, { 'Content-Type': 'text/html' });
          res.end(`<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <title>Login</title>
    <style>.error-message{color:red;display:none;}</style>
  </head>
  <body>
    <form id="loginForm">
      <input id="username" name="username" />
      <input id="password" name="password" type="password" />
      <button type="submit">Login</button>
      <div class="error-message"></div>
    </form>
    <script>
      const form = document.getElementById('loginForm');
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const u = document.getElementById('username').value;
        const p = document.getElementById('password').value;
        if (u && p && u !== 'invalid@example.com') {
          window.location.href = '/dashboard';
        } else {
          const msg = document.querySelector('.error-message');
          msg.textContent = 'Authentication failed';
          msg.style.display = 'block';
        }
      });
    </script>
  </body>
</html>`);
        });

        await new Promise<void>((resolve, reject) => {
          server!.once('error', (error: NodeJS.ErrnoException) => {
            if (error.code === 'EADDRINUSE') {
              Logger.info('Hooks.BeforeAll', `Reusing existing local test server at http://localhost:${port}`);
              server = undefined;
              resolve();
              return;
            }

            reject(error);
          });

          server!.listen(port, () => {
            Logger.info('Hooks.BeforeAll', `Started local test server at http://localhost:${port}`);
            resolve();
          });
        });
      }
    }
  } catch (err) {
    Logger.error('Hooks.BeforeAll', `Failed to start local server: ${err}`);
  }

  browserFixture = new BrowserFixture();
  await browserFixture.initializeBrowser();
  AttachmentManager.attachJson('browser_information', {
    browser: ConfigReader.config.browser,
    headless: ConfigReader.config.headless,
    baseUrl: ConfigReader.config.baseUrl
  });
  Logger.info('Hooks.BeforeAll', `Environment: ${ConfigReader.config.environment}`);
  LoggerManager.start('Framework lifecycle initialized');
});

Before(async function (this: FrameworkWorld) {
  await browserFixture.createScenarioSession();
  pageFixture = new PageFixture(browserFixture);
  this.pageFixture = pageFixture;
  currentScenarioName = this.pickle?.name ?? 'unknown';
  currentScenarioStart = Date.now();
  currentConsoleLogs = [];
  currentBrowserLogs = [];

  if (browserFixture?.page) {
    browserFixture.page.on('console', (message) => {
      const entry = `[console] ${message.type()}: ${message.text()}`;
      currentConsoleLogs.push(entry);
    });
    browserFixture.page.on('pageerror', (error) => {
      currentBrowserLogs.push(`[pageerror] ${error.message}`);
    });
    browserFixture.page.on('requestfailed', (request) => {
      currentBrowserLogs.push(`[requestfailed] ${request.failure()?.errorText || 'unknown'}`);
    });
  }

  await browserFixture.context?.tracing.start({ screenshots: true, snapshots: true, sources: true });
  LoggerManager.start(`Scenario started: ${currentScenarioName}`);
  AllureManager.story(currentScenarioName);
  AllureManager.description(`Scenario: ${currentScenarioName}`);

  const pickleWithTags = this.pickle as { tags?: Array<{ name: string }> } | undefined;
  const tags = pickleWithTags?.tags?.map((tag) => tag.name.replace(/^@/, '')) ?? [];
  tags.forEach((tag: string) => AllureManager.tag(tag));

  if (pageFixture?.page) {
    await ScreenshotReporter.capture(pageFixture.page, `before_${sanitizeName(currentScenarioName)}`);
  }
});

After(async function (this: FrameworkWorld, testCase: ITestCaseHookParameter) {
  const scenarioName = testCase.pickle?.name ?? currentScenarioName ?? 'unknown';
  const status = testCase.result?.status ?? 'UNKNOWN';
  const durationMs = Date.now() - currentScenarioStart;
  const sanitizedName = sanitizeName(scenarioName);
  const scenarioPage = pageFixture?.page ?? browserFixture.page;
  const scenarioContext = browserFixture?.context;
  const scenarioVideo = scenarioPage?.video() ?? undefined;
  PerformanceLogger.measure(`Scenario.${sanitizedName}`, durationMs);

  if (scenarioPage && status === 'PASSED') {
    await ScreenshotReporter.capture(scenarioPage, `after_${sanitizedName}`);
  }

  await attachScenarioLogs(sanitizedName, durationMs, status, scenarioPage);

  if (status === 'FAILED' || status === 'UNKNOWN') {
    await captureFailureArtifacts(
      scenarioPage,
      scenarioName,
      testCase.result?.exception as Error | undefined,
      testCase.result?.message,
      sanitizedName
    );
  }
  updateScenarioCounters(status);

  await handleTraceArtifacts(scenarioContext, sanitizedName, status);

  await browserFixture.disposeScenarioSession();

  await handleVideoArtifacts(scenarioVideo, sanitizedName, status);

  this.pageFixture = undefined;
  pageFixture = undefined;

  reportManager.updateScenarioCounts(passedScenarios, failedScenarios, skippedScenarios);
  reportManager.updateExecutionDetails({
    durationMs,
    scenarioCount: passedScenarios + failedScenarios + skippedScenarios,
    featureCount: 1,
    stepCount: 0,
    retryCount: 0
  });
  LoggerManager.end(`Scenario finished: ${scenarioName} (${status}) in ${durationMs}ms`);
});

AfterAll(async () => {
  if (browserFixture) {
    await browserFixture.dispose();
  }
  if (server) {
    server.close();
    Logger.info('Hooks.AfterAll', 'Local test server stopped');
  }
  ExecutionReporter.generateFromReportManager(reportManager, 'execution-summary', 'reports');
  LoggerManager.success('Execution summary generated', 'Hooks.AfterAll');
  Logger.info('Hooks.AfterAll', 'Test run complete');
  ExecutionLogger.logExecutionEnd('Cucumber UI execution');
});
