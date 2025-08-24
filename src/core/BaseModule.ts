import { HttpClient } from './HttpClient';

export abstract class BaseModule {
  protected readonly appId: string;
  protected readonly appSecret: string;
  protected readonly httpClient: HttpClient;

  constructor(appId: string, appSecret: string, httpClient: HttpClient) {
    this.appId = appId;
    this.appSecret = appSecret;
    this.httpClient = httpClient;
  }

  protected validateParams(params: Record<string, any>, requiredKeys: string[]): void {
    for (const key of requiredKeys) {
      if (!params[key]) {
        throw new Error(`缺少必需参数: ${key}`);
      }
    }
  }

  protected cleanParams(params: Record<string, any>): Record<string, any> {
    const cleaned: Record<string, any> = {};
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== null && value !== '') {
        cleaned[key] = value;
      }
    }
    return cleaned;
  }
}