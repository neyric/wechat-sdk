import type { CallbackParams } from '../types/auth';
export declare class UtilsModule {
    /**
     * 解析微信授权回调 URL 参数
     */
    parseCallback(url: string): CallbackParams;
    /**
     * 检测是否在微信浏览器中
     */
    isWeChatBrowser(userAgent?: string): boolean;
    /**
     * 生成随机字符串（用于 state 参数）
     */
    generateRandomString(length?: number): string;
    /**
     * 验证微信 OpenID 格式
     */
    isValidOpenId(openid: string): boolean;
    /**
     * 验证微信 UnionID 格式
     */
    isValidUnionId(unionid: string): boolean;
    /**
     * 格式化用户头像 URL（获取指定尺寸）
     */
    formatAvatarUrl(headimgurl: string, size?: 0 | 46 | 64 | 96 | 132): string;
    /**
     * URL 安全的 Base64 编码
     */
    base64UrlEncode(str: string): string;
    /**
     * URL 安全的 Base64 解码
     */
    base64UrlDecode(str: string): string;
}
