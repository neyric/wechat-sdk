import { BaseModule } from '../core/BaseModule';
import type { UserInfo } from '../types/user';

export class UserModule extends BaseModule {
  /**
   * 获取用户信息
   */
  async getUserInfo(accessToken: string, openid: string, lang: string = 'zh_CN'): Promise<UserInfo> {
    if (!accessToken || !openid) {
      throw new Error('缺少必需参数: accessToken 或 openid');
    }

    const response = await this.httpClient.get<UserInfo>(
      '/sns/userinfo',
      {
        access_token: accessToken,
        openid,
        lang
      }
    );

    return response;
  }

  /**
   * 批量获取用户信息（需要公众号权限）
   */
  async batchGetUserInfo(accessToken: string, openids: string[]): Promise<UserInfo[]> {
    if (!accessToken || !openids || openids.length === 0) {
      throw new Error('缺少必需参数: accessToken 或 openids');
    }

    if (openids.length > 100) {
      throw new Error('单次最多只能获取100个用户信息');
    }

    const userList = openids.map(openid => ({
      openid,
      lang: 'zh_CN'
    }));

    const response = await this.httpClient.post<{ user_info_list: UserInfo[] }>(
      '/cgi-bin/user/info/batchget',
      { user_list: userList },
      { access_token: accessToken }
    );

    return response.user_info_list;
  }
}