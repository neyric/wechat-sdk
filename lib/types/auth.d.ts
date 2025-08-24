export declare enum WeChatScope {
    BASE = "snsapi_base",
    USERINFO = "snsapi_userinfo"
}
export interface AuthURLParams {
    redirectUri: string;
    scope?: WeChatScope;
    state?: string;
}
export interface AccessTokenResponse {
    access_token: string;
    expires_in: number;
    refresh_token: string;
    openid: string;
    scope: string;
    unionid?: string;
}
export interface TokenValidateResponse {
    errcode: number;
    errmsg: string;
}
export interface CallbackParams {
    code?: string;
    state?: string;
    error?: string;
}
