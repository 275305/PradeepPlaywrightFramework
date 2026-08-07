import { EnvironmentConfig } from '../config/environmentConfig';

export class EnvironmentUtils {
    public static getEnvironment(): string {
        const env = process.env.ENV || process.env.NODE_ENV || 'local';
        return env.toLowerCase();
    }

    public static getBaseUrl(environment?: string): string {
        const key = environment ? environment.toLowerCase() : EnvironmentUtils.getEnvironment();
        return EnvironmentConfig[key]?.baseUrl || EnvironmentConfig.local.baseUrl;
    }

    public static isLocal(): boolean {
        return EnvironmentUtils.getEnvironment() === 'local';
    }

    public static isProduction(): boolean {
        const env = EnvironmentUtils.getEnvironment();
        return env === 'prod' || env === 'production';
    }
}
