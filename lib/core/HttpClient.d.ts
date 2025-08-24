export interface HttpClientConfig {
    baseURL?: string;
    timeout?: number;
}
export interface RequestOptions {
    method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
    params?: Record<string, any>;
    data?: any;
    headers?: Record<string, string>;
}
export declare class HttpClient {
    private readonly baseURL;
    private readonly timeout;
    constructor(config?: HttpClientConfig);
    request<T = any>(url: string, options?: RequestOptions): Promise<T>;
    get<T = any>(url: string, params?: Record<string, any>): Promise<T>;
    post<T = any>(url: string, data?: any, params?: Record<string, any>): Promise<T>;
}
