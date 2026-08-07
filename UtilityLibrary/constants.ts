export const DEFAULT_TIMEOUT_MS = 30000;
export const SCREENSHOT_DIRECTORY = 'screenshots';
export const REPORT_DIRECTORY = 'reports';
export const LOG_DIRECTORY = 'logs';
export const TRACE_DIRECTORY = 'traces';
export const DOWNLOAD_DIRECTORY = 'downloads';
export const ENVIRONMENTS = ['local', 'dev', 'qa', 'uat', 'stage', 'prod'] as const;
export type EnvironmentName = (typeof ENVIRONMENTS)[number];
