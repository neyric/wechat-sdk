/**
 * 错误代码常量
 */
export enum WechatErrorCode {
  // HTTP 状态码相关
  BAD_REQUEST = 400,           // 参数验证错误
  TIMEOUT = 408,               // 请求超时
  INTERNAL_SERVER_ERROR = 500, // 网络错误/未知错误
  
  // 配置错误
  CONFIG_ERROR = 1000,
}

/**
 * 微信SDK错误类型枚举
 */
export enum WechatErrorType {
  // 网络相关错误
  NETWORK_ERROR = 'NETWORK_ERROR',
  TIMEOUT_ERROR = 'TIMEOUT_ERROR',
  
  // API业务错误
  API_ERROR = 'API_ERROR',
  
  // 参数验证错误
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  
  // 配置错误
  CONFIG_ERROR = 'CONFIG_ERROR',
  
  // 未知错误
  UNKNOWN_ERROR = 'UNKNOWN_ERROR'
}

/**
 * 微信SDK错误类
 */
export class WechatError extends Error {
  /**
   * 错误代码
   */
  public readonly code: number;
  
  /**
   * 错误类型
   */
  public readonly type: WechatErrorType;
  
  /**
   * 原始错误对象（如果有）
   */
  public readonly originalError?: Error;
  
  /**
   * 请求相关信息（用于调试）
   */
  public readonly requestInfo?: {
    method?: string;
    url?: string;
    params?: any;
    headers?: Record<string, string>;
  };
  
  /**
   * 微信API返回的原始响应（如果有）
   */
  public readonly apiResponse?: {
    errcode?: number;
    errmsg?: string;
    [key: string]: any;
  };

  constructor(
    message: string,
    code: number,
    type: WechatErrorType = WechatErrorType.UNKNOWN_ERROR,
    options?: {
      originalError?: Error;
      requestInfo?: WechatError['requestInfo'];
      apiResponse?: WechatError['apiResponse'];
    }
  ) {
    super(message);
    
    this.name = 'WechatError';
    this.code = code;
    this.type = type;
    this.originalError = options?.originalError;
    this.requestInfo = options?.requestInfo;
    this.apiResponse = options?.apiResponse;
    
    // 保持正确的错误堆栈
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, WechatError);
    }
  }

  /**
   * 判断是否为网络相关错误
   */
  isNetworkError(): boolean {
    return this.type === WechatErrorType.NETWORK_ERROR || this.type === WechatErrorType.TIMEOUT_ERROR;
  }
  
  /**
   * 判断是否为API业务错误
   */
  isApiError(): boolean {
    return this.type === WechatErrorType.API_ERROR;
  }
  
  /**
   * 判断是否为参数验证错误
   */
  isValidationError(): boolean {
    return this.type === WechatErrorType.VALIDATION_ERROR;
  }
  
  /**
   * 获取详细的错误信息对象
   */
  toJSON() {
    return {
      name: this.name,
      message: this.message,
      code: this.code,
      type: this.type,
      stack: this.stack,
      originalError: this.originalError ? {
        name: this.originalError.name,
        message: this.originalError.message,
        stack: this.originalError.stack
      } : undefined,
      requestInfo: this.requestInfo,
      apiResponse: this.apiResponse
    };
  }
}

/**
 * 创建API错误的便捷方法
 */
export function createApiError(
  errcode: number,
  errmsg: string,
  requestInfo?: WechatError['requestInfo']
): WechatError {
  return new WechatError(
    `API Error: ${errmsg}`,
    errcode,
    WechatErrorType.API_ERROR,
    {
      apiResponse: { errcode, errmsg },
      requestInfo
    }
  );
}

/**
 * 创建网络错误的便捷方法
 */
export function createNetworkError(
  message: string,
  originalError?: Error,
  requestInfo?: WechatError['requestInfo']
): WechatError {
  return new WechatError(
    message,
    WechatErrorCode.INTERNAL_SERVER_ERROR,
    WechatErrorType.NETWORK_ERROR,
    {
      originalError,
      requestInfo
    }
  );
}

/**
 * 创建参数验证错误的便捷方法
 */
export function createValidationError(
  message: string,
  invalidParam?: string
): WechatError {
  return new WechatError(
    message,
    WechatErrorCode.BAD_REQUEST,
    WechatErrorType.VALIDATION_ERROR,
    {
      requestInfo: invalidParam ? { params: { invalidParam } } : undefined
    }
  );
}