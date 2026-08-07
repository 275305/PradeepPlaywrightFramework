export interface ApiRequest {
    method: string;
    url: string;
    headers?: Record<string, string>;
    body?: unknown;
    queryParams?: Record<string, string>;
    timeout?: number;
    auth?: {
        type: 'bearer' | 'basic' | 'oauth' | 'apikey' | 'jwt';
        token?: string;
        username?: string;
        password?: string;
        key?: string;
        value?: string;
    };
}
