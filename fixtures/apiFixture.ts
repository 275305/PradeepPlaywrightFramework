import { ApiHelper } from '../src/framework/api/ApiHelper';
import { ApiRequest } from '../src/framework/api/ApiRequest';
import { ApiResponse } from '../src/framework/api/ApiResponse';
import { ApiAuthentication } from '../src/framework/api/ApiAuthentication';
import { RequestBuilder } from '../src/framework/api/RequestBuilder';
import { ResponseValidator } from '../src/framework/api/ResponseValidator';
import { SchemaValidator } from '../src/framework/api/SchemaValidator';
import { AllureManager } from '../src/framework/reporting/AllureManager';
import { AttachmentManager } from '../src/framework/reporting/AttachmentManager';
import { ConfigReader } from '../config/configReader';
import { TestDataManager } from '../UtilityLibrary/testDataManager';

export type ApiAuthMode = 'bearer' | 'basic' | 'apikey' | 'oauth';

export class ApiFixture {
    private readonly helper: ApiHelper;
    private readonly schemaValidator = new SchemaValidator();
    private lastResponse?: ApiResponse<unknown>;
    private lastRequest?: ApiRequest;

    constructor(baseUrl = ConfigReader.config.baseUrl) {
        this.helper = new ApiHelper(baseUrl);
    }

    public buildRequest(method: string, url: string, body?: unknown, headers?: Record<string, string>): ApiRequest {
        const builder = new RequestBuilder(url).setMethod(method);
        if (body !== undefined) {
            builder.setBody(body);
        }
        if (headers) {
            Object.entries(headers).forEach(([name, value]) => builder.setHeader(name, value));
        }
        const request = builder.build();
        this.lastRequest = request;
        return request;
    }

    public async send<T>(request: ApiRequest): Promise<ApiResponse<T>> {
        const startedAt = Date.now();
        await AllureManager.step(`API ${request.method.toUpperCase()} ${request.url}`, () => undefined);

        const response = await this.helper.execute<T>(request);
        this.lastRequest = request;
        this.lastResponse = response as ApiResponse<unknown>;

        AttachmentManager.attachJson('api_last_request', request);
        AttachmentManager.attachJson('api_last_response', response);
        AttachmentManager.attachJson('api_execution_timing', {
            method: request.method.toUpperCase(),
            url: request.url,
            durationMs: response.durationMs || Date.now() - startedAt
        });

        return response;
    }

    public async get<T>(url: string, headers?: Record<string, string>): Promise<ApiResponse<T>> {
        return this.send<T>(this.buildRequest('GET', url, undefined, headers));
    }

    public async post<T>(url: string, body?: unknown, headers?: Record<string, string>): Promise<ApiResponse<T>> {
        return this.send<T>(this.buildRequest('POST', url, body, headers));
    }

    public async put<T>(url: string, body?: unknown, headers?: Record<string, string>): Promise<ApiResponse<T>> {
        return this.send<T>(this.buildRequest('PUT', url, body, headers));
    }

    public async patch<T>(url: string, body?: unknown, headers?: Record<string, string>): Promise<ApiResponse<T>> {
        return this.send<T>(this.buildRequest('PATCH', url, body, headers));
    }

    public async delete<T>(url: string, headers?: Record<string, string>): Promise<ApiResponse<T>> {
        return this.send<T>(this.buildRequest('DELETE', url, undefined, headers));
    }

    public authenticate(mode: ApiAuthMode, credentials: Record<string, string>): Record<string, string> {
        switch (mode) {
            case 'bearer':
                return { Authorization: 'Bearer ' + ApiAuthentication.bearer(credentials.token || '').token };
            case 'basic':
                return this.createBasicAuthHeader(credentials.username || '', credentials.password || '');
            case 'apikey':
                return { [ApiAuthentication.apiKey(credentials.key || 'x-api-key', credentials.value || '').key]: credentials.value || '' };
            case 'oauth':
                return { Authorization: 'Bearer ' + ApiAuthentication.oauth(credentials.token || '').token };
            default:
                return {};
        }
    }

    private createBasicAuthHeader(username: string, password: string): Record<string, string> {
        const auth = ApiAuthentication.basic(username, password);
        return { Authorization: 'Basic ' + Buffer.from(`${auth.username}:${auth.password}`).toString('base64') };
    }

    public assertStatus(expectedStatus: number): void {
        if (!this.lastResponse) {
            throw new Error('No API response available for status assertion');
        }
        ResponseValidator.hasStatus(this.lastResponse, expectedStatus);
    }

    public assertHeader(name: string, expectedValue?: string): void {
        if (!this.lastResponse) {
            throw new Error('No API response available for header assertion');
        }
        ResponseValidator.hasHeader(this.lastResponse, name);
        if (expectedValue !== undefined) {
            const actualValue = this.lastResponse.headers[name];
            if (actualValue !== expectedValue) {
                throw new Error(`Expected header ${name} to equal ${expectedValue} but received ${actualValue}`);
            }
        }
    }

    public assertJsonPath(path: string): void {
        if (!this.lastResponse) {
            throw new Error('No API response available for JSON path assertion');
        }
        ResponseValidator.hasJsonPath(this.lastResponse, path);
    }

    public assertResponseTime(maxMs: number): void {
        if (!this.lastResponse) {
            throw new Error('No API response available for response-time assertion');
        }
        ResponseValidator.hasResponseTime(this.lastResponse, maxMs);
    }

    public assertSchema(schema: Record<string, unknown>): void {
        if (!this.lastResponse) {
            throw new Error('No API response available for schema assertion');
        }
        if (!this.schemaValidator.validate(schema, this.lastResponse.body)) {
            throw new Error('API schema validation failed');
        }
    }

    public getLastResponse<T>(): ApiResponse<T> | undefined {
        return this.lastResponse as ApiResponse<T> | undefined;
    }

    public getLastRequest(): ApiRequest | undefined {
        return this.lastRequest;
    }

    public loadPayload<T>(relativePath: string): T {
        return TestDataManager.readJson<T>(relativePath);
    }
}
