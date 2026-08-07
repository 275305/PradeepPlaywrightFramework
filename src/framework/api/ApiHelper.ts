import { ApiClient } from './ApiClient';
import { ApiRequest } from './ApiRequest';
import { ApiResponse } from './ApiResponse';
import { RequestBuilder } from './RequestBuilder';

export class ApiHelper {
    private readonly client: ApiClient;

    constructor(baseUrl?: string) {
        this.client = new ApiClient(baseUrl);
    }

    public async get<T>(url: string, headers?: Record<string, string>): Promise<ApiResponse<T>> {
        return this.executeMethod<T>('GET', url, undefined, headers);
    }

    public async post<T>(url: string, body?: unknown, headers?: Record<string, string>): Promise<ApiResponse<T>> {
        return this.executeMethod<T>('POST', url, body, headers);
    }

    public async put<T>(url: string, body?: unknown, headers?: Record<string, string>): Promise<ApiResponse<T>> {
        return this.executeMethod<T>('PUT', url, body, headers);
    }

    public async patch<T>(url: string, body?: unknown, headers?: Record<string, string>): Promise<ApiResponse<T>> {
        return this.executeMethod<T>('PATCH', url, body, headers);
    }

    public async delete<T>(url: string, headers?: Record<string, string>): Promise<ApiResponse<T>> {
        return this.executeMethod<T>('DELETE', url, undefined, headers);
    }

    private async executeMethod<T>(method: string, url: string, body?: unknown, headers?: Record<string, string>): Promise<ApiResponse<T>> {
        const request = new RequestBuilder(url).setMethod(method).setHeader('Accept', 'application/json');
        if (body !== undefined) {
            request.setBody(body);
        }
        if (headers) {
            Object.entries(headers).forEach(([name, value]) => request.setHeader(name, value));
        }
        return this.client.execute<T>(request.build());
    }

    public async execute<T>(request: ApiRequest): Promise<ApiResponse<T>> {
        return this.client.execute<T>(request);
    }
}
