import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';
import { ApiRequest } from './ApiRequest';
import { ApiResponse } from './ApiResponse';
import { ApiLogger } from '../logging/ApiLogger';
import { AttachmentManager } from '../reporting/AttachmentManager';

export class ApiClient {
    private readonly client: AxiosInstance;

    constructor(baseUrl?: string) {
        this.client = axios.create({
            baseURL: baseUrl,
            timeout: 30000,
            validateStatus: () => true
        });
    }

    public async execute<T>(request: ApiRequest): Promise<ApiResponse<T>> {
        const startedAt = Date.now();
        ApiLogger.request(request.method.toUpperCase(), request.url, request.headers, request.body);

        const requestPayload = {
            method: request.method.toUpperCase(),
            url: request.url,
            headers: request.headers,
            body: request.body,
            queryParams: request.queryParams
        };
        AttachmentManager.attachJson(`api_request_${request.method.toLowerCase()}`, requestPayload);

        const config: AxiosRequestConfig = {
            method: request.method.toLowerCase(),
            url: request.url,
            headers: request.headers,
            data: request.body,
            params: request.queryParams,
            timeout: request.timeout || 30000
        };

        if (request.auth) {
            this.applyAuthentication(config, request.auth);
        }

        const response = await this.client.request<T>(config);
        const durationMs = Date.now() - startedAt;
        ApiLogger.response(request.method.toUpperCase(), request.url, response.status, durationMs);

        const responsePayload = {
            status: response.status,
            headers: response.headers as Record<string, string>,
            body: response.data as T,
            durationMs,
            url: request.url
        };
        AttachmentManager.attachJson(`api_response_${request.method.toLowerCase()}`, responsePayload);

        return {
            status: response.status,
            headers: response.headers as Record<string, string>,
            body: response.data as T,
            durationMs,
            url: request.url
        };
    }

    private applyAuthentication(config: AxiosRequestConfig, auth: NonNullable<ApiRequest['auth']>): void {
        switch (auth.type) {
            case 'bearer':
                config.headers = { ...config.headers, Authorization: `Bearer ${auth.token}` };
                break;
            case 'basic':
                config.auth = { username: auth.username || '', password: auth.password || '' };
                break;
            case 'oauth':
                config.headers = { ...config.headers, Authorization: `OAuth ${auth.token}` };
                break;
            case 'apikey':
                config.headers = { ...config.headers, [auth.key || 'x-api-key']: auth.value || '' };
                break;
            case 'jwt':
                config.headers = { ...config.headers, Authorization: `JWT ${auth.token}` };
                break;
        }
    }
}
