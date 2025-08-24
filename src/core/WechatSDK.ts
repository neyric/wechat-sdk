import { HttpClient } from './HttpClient';
import { AuthModule } from '../modules/AuthModule';
import { UserModule } from '../modules/UserModule';
import { UtilsModule } from '../modules/UtilsModule';
import type { SDKConfig } from '../types/common';

export class WechatSDK {
  private readonly appId: string;
  private readonly appSecret: string;
  private readonly httpClient: HttpClient;
  
  public readonly auth: AuthModule;
  public readonly user: UserModule;
  public readonly utils: UtilsModule;
  
  constructor(appId: string, appSecret: string, config?: SDKConfig) {
    if (!appId || !appSecret) {
      throw new Error('appId 和 appSecret 是必需的');
    }
    
    this.appId = appId;
    this.appSecret = appSecret;
    this.httpClient = new HttpClient(config);
    
    this.auth = new AuthModule(appId, appSecret, this.httpClient);
    this.user = new UserModule(appId, appSecret, this.httpClient);
    this.utils = new UtilsModule();
  }
  
  /**
   * 获取 App ID
   */
  getAppId(): string {
    return this.appId;
  }
  
  /**
   * 创建新的 SDK 实例（便于测试和多账号管理）
   */
  static create(appId: string, appSecret: string, config?: SDKConfig): WechatSDK {
    return new WechatSDK(appId, appSecret, config);
  }
}