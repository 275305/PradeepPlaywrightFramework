import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'dotenv';
import { Logger } from '../UtilityLibrary/logger';
import { JsonUtils } from '../UtilityLibrary/jsonUtils';
import { EnvironmentConfig, EnvironmentSettings } from './environmentConfig';

export type BrowserName = 'chromium' | 'firefox' | 'webkit' | 'chrome' | 'msedge';

export interface FrameworkConfig {
  environment: string;
  baseUrl: string;
  browser: BrowserName;
  headless: boolean;
  timeout: number;
  retry: number;
  parallelWorkers: number;
  username: string;
  password: string;
  cucumberTags: string;
}

const envFile = path.resolve(process.cwd(), '.env');

function loadDotEnv(): Record<string, string> {
  if (fs.existsSync(envFile)) {
    const fileContents = fs.readFileSync(envFile, 'utf8');
    return parse(fileContents);
  }
  return {};
}

function parseBoolean(value: string | undefined, fallback: boolean): boolean {
  if (value === undefined) {
    return fallback;
  }
  return value.toLowerCase() === 'true';
}

function parseNumber(value: string | undefined, fallback: number): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function resolveBaseUrl(env: string, envOverride?: string): string {
  if (envOverride && envOverride.trim().length > 0) {
    return envOverride;
  }

  const environmentSettings: EnvironmentSettings = EnvironmentConfig[env] || EnvironmentConfig.local;
  return environmentSettings.baseUrl;
}

export class ConfigReader {
  public static readonly config: FrameworkConfig = ConfigReader.initialize();

  private static initialize(): FrameworkConfig {
    const env = { ...process.env, ...loadDotEnv() };
    const environment = (env.ENV || 'local').toLowerCase();
    const browser = (env.BROWSER || 'chromium') as BrowserName;
    const cucumberTags = env.CUCUMBER_TAGS || '';

    const config: FrameworkConfig = {
      environment,
      baseUrl: resolveBaseUrl(environment, env.BASE_URL),
      browser,
      headless: parseBoolean(env.HEADLESS, true),
      timeout: parseNumber(env.TIMEOUT, 60000),
      retry: parseNumber(env.RETRY, 1),
      parallelWorkers: parseNumber(env.PARALLEL_WORKERS, 1),
      username: env.USERNAME || '',
      password: env.PASSWORD || '',
      cucumberTags
    };

    Logger.info('ConfigReader', `Loaded configuration for environment: ${config.environment}`);
    return config;
  }

  public static getCredentialFilePath(): string {
    const environment = ConfigReader.config.environment;
    return path.resolve(process.cwd(), 'test-data', `credentials.${environment}.json`);
  }

  public static loadEnvironmentData<T>(): T {
    const filePath = ConfigReader.getCredentialFilePath();
    return JsonUtils.readJsonFile<T>(filePath);
  }
}
