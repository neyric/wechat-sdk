import { BaseModule } from '../core/BaseModule';
import type { UserInfo } from '../types/user';
export declare class UserModule extends BaseModule {
    /**
     * 获取用户信息
     */
    getUserInfo(accessToken: string, openid: string, lang?: string): Promise<UserInfo>;
    /**
     * 批量获取用户信息（需要公众号权限）
     */
    batchGetUserInfo(accessToken: string, openids: string[]): Promise<UserInfo[]>;
}
