import { BaseModule } from '../core/BaseModule';
import type { AuthURLParams, AccessTokenResponse } from '../types/auth';
export declare class AuthModule extends BaseModule {
    /**
     * 生成微信授权链接
     */
    getAuthURL(params: AuthURLParams): string;
    /**
     * 通过 code 换取网页授权 access_token
     */
    code2Session(code: string): Promise<AccessTokenResponse>;
    /**
     * 刷新 access_token
     */
    refreshToken(refreshToken: string): Promise<AccessTokenResponse>;
    /**
     * 检验授权凭证（access_token）是否有效
     */
    validateToken(accessToken: string, openid: string): Promise<boolean>;
}
