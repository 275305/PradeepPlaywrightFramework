export interface ApiResponse<T = unknown> {
    status: number;
    headers: Record<string, string>;
    body: T;
    durationMs: number;
    url: string;
}
