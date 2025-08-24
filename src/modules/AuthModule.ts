import { BaseModule } from '../core/BaseModule';
import type { 
  AuthURLParams, 
  AccessTokenResponse, 
  TokenValidateResponse
} from '../types/auth';
import { WeChatScope } from '../types/auth';

export class AuthModule extends BaseModule {
  /**
   * 生成微信授权链接
   */
  getAuthURL(params: AuthURLParams): string {
    this.validateParams(params, ['redirectUri']);
    
    const { redirectUri, scope = WeChatScope.BASE, state = '' } = params;
    
    const baseURL = 'https://open.weixin.qq.com/connect/oauth2/authorize';
    const urlParams = new URLSearchParams({
      appid: this.appId,
      redirect_uri: redirectUri,
      response_type: 'code',
      scope,
      state
    });
    
    return `${baseURL}?${urlParams.toString()}#wechat_redirect`;
  }

  /**
   * 通过 code 换取网页授权 access_token
   */
  async code2Session(code: string): Promise<AccessTokenResponse> {
    if (!code) {
      throw new Error('缺少必需参数: code');
    }

    const response = await this.httpClient.get<AccessTokenResponse>(
      '/sns/oauth2/access_token',
      {
        appid: this.appId,
        secret: this.appSecret,
        code,
        grant_type: 'authorization_code'
      }
    );

    return response;
  }

  /**
   * 刷新 access_token
   */
  async refreshToken(refreshToken: string): Promise<AccessTokenResponse> {
    if (!refreshToken) {
      throw new Error('缺少必需参数: refreshToken');
    }

    const response = await this.httpClient.get<AccessTokenResponse>(
      '/sns/oauth2/refresh_token',
      {
        appid: this.appId,
        refresh_token: refreshToken,
        grant_type: 'refresh_token'
      }
    );

    return response;
  }

  /**
   * 检验授权凭证（access_token）是否有效
   */
  async validateToken(accessToken: string, openid: string): Promise<boolean> {
    if (!accessToken || !openid) {
      throw new Error('缺少必需参数: accessToken 或 openid');
    }

    try {
      const response = await this.httpClient.get<TokenValidateResponse>(
        '/sns/auth',
        {
          access_token: accessToken,
          openid
        }
      );
      
      return response.errcode === 0;
    } catch {
      return false;
    }
  }
}