export interface EnvironmentSettings {
    baseUrl: string;
}

export const EnvironmentConfig: Record<string, EnvironmentSettings> = {
    local: {
        baseUrl: 'http://localhost:3000'
    },
    dev: {
        baseUrl: 'https://dev.example.com'
    },
    qa: {
        baseUrl: 'https://qa.example.com'
    },
    uat: {
        baseUrl: 'https://uat.example.com'
    },
    prod: {
        baseUrl: 'https://www.example.com'
    }
};
