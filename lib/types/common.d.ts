export interface SDKConfig {
    baseURL?: string;
    timeout?: number;
}
export interface WeChatAPIError {
    errcode: number;
    errmsg: string;
}
export interface WeChatAPIResponse<T = any> {
    errcode?: number;
    errmsg?: string;
    data?: T;
}
