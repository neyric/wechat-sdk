import type { CallbackParams } from '../types/auth';

export class UtilsModule {
  /**
   * 解析微信授权回调 URL 参数
   */
  parseCallback(url: string): CallbackParams {
    const urlObj = new URL(url);
    const params: CallbackParams = {};
    
    const code = urlObj.searchParams.get('code');
    const state = urlObj.searchParams.get('state');
    const error = urlObj.searchParams.get('error');
    
    if (code) params.code = code;
    if (state) params.state = state;
    if (error) params.error = error;
    
    return params;
  }

  /**
   * 检测是否在微信浏览器中
   */
  isWeChatBrowser(userAgent?: string): boolean {
    const ua = userAgent || (typeof window !== 'undefined' ? window.navigator.userAgent : '');
    return /MicroMessenger/i.test(ua);
  }

  /**
   * 生成随机字符串（用于 state 参数）
   */
  generateRandomString(length: number = 16): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  /**
   * 验证微信 OpenID 格式
   */
  isValidOpenId(openid: string): boolean {
    return /^o[0-9a-zA-Z_-]{27}$/.test(openid);
  }

  /**
   * 验证微信 UnionID 格式
   */
  isValidUnionId(unionid: string): boolean {
    return /^o[0-9a-zA-Z_-]{27,29}$/.test(unionid);
  }

  /**
   * 格式化用户头像 URL（获取指定尺寸）
   */
  formatAvatarUrl(headimgurl: string, size: 0 | 46 | 64 | 96 | 132 = 132): string {
    if (!headimgurl) return '';
    
    return headimgurl.replace(/\/\d+$/, `/${size}`);
  }

  /**
   * URL 安全的 Base64 编码
   */
  base64UrlEncode(str: string): string {
    return Buffer.from(str)
      .toString('base64')
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=/g, '');
  }

  /**
   * URL 安全的 Base64 解码
   */
  base64UrlDecode(str: string): string {
    str = (str + '===').slice(0, str.length + (str.length % 4));
    return Buffer.from(str.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString();
  }
}