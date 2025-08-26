import { WechatError, WechatErrorType, WechatErrorCode, createApiError, createNetworkError } from '../types/errors';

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

export class HttpClient {
  private readonly baseURL: string;
  private readonly timeout: number;

  constructor(config: HttpClientConfig = {}) {
    this.baseURL = config.baseURL || 'https://api.weixin.qq.com';
    this.timeout = config.timeout || 30000;
  }

  async request<T = any>(url: string, options: RequestOptions = {}): Promise<T> {
    const { method = 'GET', params, data, headers = {} } = options;
    
    let requestURL = url.startsWith('http') ? url : `${this.baseURL}${url}`;
    
    if (params && Object.keys(params).length > 0) {
      const queryString = new URLSearchParams(params).toString();
      requestURL += `?${queryString}`;
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);

    try {
      const response = await fetch(requestURL, {
        method,
        headers: {
          'Content-Type': 'application/json',
          ...headers,
        },
        body: data ? JSON.stringify(data) : undefined,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      const responseData = await response.json();

      if (responseData.errcode && responseData.errcode !== 0) {
        throw createApiError(
          responseData.errcode,
          responseData.errmsg || '未知API错误',
          {
            method,
            url: requestURL,
            params,
            headers
          }
        );
      }

      return responseData;
    } catch (error) {
      clearTimeout(timeoutId);
      
      // 如果已经是WechatError，直接抛出
      if (error instanceof WechatError) {
        throw error;
      }
      
      if (error instanceof Error) {
        if (error.name === 'AbortError') {
          throw new WechatError(
            `请求超时 (${this.timeout}ms)`,
            WechatErrorCode.TIMEOUT,
            WechatErrorType.TIMEOUT_ERROR,
            {
              originalError: error,
              requestInfo: {
                method,
                url: requestURL,
                params,
                headers
              }
            }
          );
        }
        
        // 网络错误
        throw createNetworkError(
          `网络请求失败: ${error.message}`,
          error,
          {
            method,
            url: requestURL,
            params,
            headers
          }
        );
      }
      
      // 未知错误
      throw new WechatError(
        '请求失败: 未知错误',
        WechatErrorCode.INTERNAL_SERVER_ERROR,
        WechatErrorType.UNKNOWN_ERROR,
        {
          requestInfo: {
            method,
            url: requestURL,
            params,
            headers
          }
        }
      );
    }
  }

  async get<T = any>(url: string, params?: Record<string, any>): Promise<T> {
    return this.request<T>(url, { method: 'GET', params });
  }

  async post<T = any>(url: string, data?: any, params?: Record<string, any>): Promise<T> {
    return this.request<T>(url, { method: 'POST', data, params });
  }
}