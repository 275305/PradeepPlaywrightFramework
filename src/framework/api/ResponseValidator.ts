import { ApiResponse } from './ApiResponse';

export class ResponseValidator {
    public static hasStatus<T>(response: ApiResponse<T>, expectedStatus: number): void {
        if (response.status !== expectedStatus) {
            throw new Error(`Expected status ${expectedStatus} but received ${response.status}`);
        }
    }

    public static hasHeader<T>(response: ApiResponse<T>, headerName: string): void {
        if (!response.headers[headerName]) {
            throw new Error(`Missing header ${headerName}`);
        }
    }

    public static hasJsonPath<T>(response: ApiResponse<T>, path: string): void {
        const value = this.resolveJsonPath(response.body as Record<string, unknown>, path);
        if (value === undefined) {
            throw new Error(`JSON path not found: ${path}`);
        }
    }

    public static hasResponseTime<T>(response: ApiResponse<T>, maxMs: number): void {
        if (response.durationMs > maxMs) {
            throw new Error(`Response time ${response.durationMs}ms exceeded ${maxMs}ms`);
        }
    }

    private static resolveJsonPath(obj: Record<string, unknown>, path: string): unknown {
        return path.split('.').reduce<unknown>((current, key) => {
            if (current && typeof current === 'object' && key in current) {
                return (current as Record<string, unknown>)[key];
            }
            return undefined;
        }, obj);
    }
}
