import { ApiRequest } from './ApiRequest';

export class RequestBuilder {
    private request: ApiRequest;

    constructor(baseUrl = '') {
        this.request = {
            method: 'GET',
            url: baseUrl
        };
    }

    public setBaseUrl(baseUrl: string): RequestBuilder {
        this.request.url = baseUrl;
        return this;
    }

    public setMethod(method: string): RequestBuilder {
        this.request.method = method;
        return this;
    }

    public setHeader(name: string, value: string): RequestBuilder {
        this.request.headers = { ...(this.request.headers || {}), [name]: value };
        return this;
    }

    public setBody(body: unknown): RequestBuilder {
        this.request.body = body;
        return this;
    }

    public setQueryParam(name: string, value: string): RequestBuilder {
        this.request.queryParams = { ...(this.request.queryParams || {}), [name]: value };
        return this;
    }

    public setTimeout(timeout: number): RequestBuilder {
        this.request.timeout = timeout;
        return this;
    }

    public setToken(token: string, type: NonNullable<ApiRequest['auth']>['type'] = 'bearer'): RequestBuilder {
        this.request.auth = { type, token };
        return this;
    }

    public build(): ApiRequest {
        return { ...this.request };
    }
}
