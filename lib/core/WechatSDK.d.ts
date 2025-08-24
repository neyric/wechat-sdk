import { AuthModule } from '../modules/AuthModule';
import { UserModule } from '../modules/UserModule';
import { UtilsModule } from '../modules/UtilsModule';
import type { SDKConfig } from '../types/common';
export declare class WechatSDK {
    private readonly appId;
    private readonly appSecret;
    private readonly httpClient;
    readonly auth: AuthModule;
    readonly user: UserModule;
    readonly utils: UtilsModule;
    constructor(appId: string, appSecret: string, config?: SDKConfig);
    /**
     * 获取 App ID
     */
    getAppId(): string;
    /**
     * 创建新的 SDK 实例（便于测试和多账号管理）
     */
    static create(appId: string, appSecret: string, config?: SDKConfig): WechatSDK;
}
