# 微信 OAuth SDK API 文档

## 安装

```bash
npm install @wechat/oauth-sdk
# 或
bun add @wechat/oauth-sdk
```

## 快速开始

```typescript
import { WechatSDK } from '@wechat/oauth-sdk';

const wxsdk = new WechatSDK('appId', 'appSecret');
```

## API 参考

### WechatSDK

主类，用于初始化 SDK。

```typescript
new WechatSDK(appId: string, appSecret: string, config?: SDKConfig)
```

**参数：**
- `appId` - 微信公众号 AppID
- `appSecret` - 微信公众号 AppSecret
- `config` - 可选配置
  - `baseURL` - API 基础 URL（默认：https://api.weixin.qq.com）
  - `timeout` - 请求超时时间（默认：30000ms）

### auth 模块

#### getAuthURL(params)

生成微信网页授权链接。

```typescript
const url = wxsdk.auth.getAuthURL({
  redirectUri: 'https://example.com/callback',
  scope: WeChatScope.USERINFO,
  state: 'custom_state'
});
```

**参数：**
- `redirectUri` - 授权后重定向的回调链接地址
- `scope` - 应用授权作用域
  - `WeChatScope.BASE` - 静默授权，可获取 openid
  - `WeChatScope.USERINFO` - 弹出授权页面，可获取用户信息
- `state` - 重定向后会带上 state 参数

#### code2Session(code)

通过 code 换取网页授权 access_token。

```typescript
const tokenData = await wxsdk.auth.code2Session('CODE_FROM_CALLBACK');
```

**返回：**
```typescript
{
  access_token: string;
  expires_in: number;
  refresh_token: string;
  openid: string;
  scope: string;
  unionid?: string;
}
```

#### refreshToken(refreshToken)

刷新 access_token。

```typescript
const newToken = await wxsdk.auth.refreshToken('REFRESH_TOKEN');
```

#### validateToken(accessToken, openid)

检验授权凭证是否有效。

```typescript
const isValid = await wxsdk.auth.validateToken('ACCESS_TOKEN', 'OPENID');
```

### user 模块

#### getUserInfo(accessToken, openid, lang?)

获取用户信息。

```typescript
const userInfo = await wxsdk.user.getUserInfo('ACCESS_TOKEN', 'OPENID');
```

**返回：**
```typescript
{
  openid: string;
  nickname: string;
  sex: number;
  province: string;
  city: string;
  country: string;
  headimgurl: string;
  privilege: string[];
  unionid?: string;
}
```

### utils 模块

#### parseCallback(url)

解析微信授权回调 URL 参数。

```typescript
const params = wxsdk.utils.parseCallback('https://example.com/callback?code=CODE&state=STATE');
// { code: 'CODE', state: 'STATE' }
```

#### isWeChatBrowser(userAgent?)

检测是否在微信浏览器中。

```typescript
const isInWeChat = wxsdk.utils.isWeChatBrowser();
```

#### generateRandomString(length?)

生成随机字符串（用于 state 参数）。

```typescript
const state = wxsdk.utils.generateRandomString(32);
```

#### isValidOpenId(openid)

验证微信 OpenID 格式。

```typescript
const isValid = wxsdk.utils.isValidOpenId('o6_bmjrPTlm6_2sgVt7hMZOPfL2M');
```

#### formatAvatarUrl(headimgurl, size)

格式化用户头像 URL，获取指定尺寸。

```typescript
const avatar = wxsdk.utils.formatAvatarUrl(userInfo.headimgurl, 64);
```

**尺寸选项：** 0, 46, 64, 96, 132

## 完整示例

```typescript
import { WechatSDK, WeChatScope } from '@wechat/oauth-sdk';

const wxsdk = new WechatSDK('appId', 'appSecret');

// 1. 生成授权链接
const authUrl = wxsdk.auth.getAuthURL({
  redirectUri: 'https://example.com/callback',
  scope: WeChatScope.USERINFO,
  state: wxsdk.utils.generateRandomString()
});

// 2. 处理回调
async function handleCallback(url: string) {
  const params = wxsdk.utils.parseCallback(url);
  
  if (params.code) {
    // 换取 token
    const tokenData = await wxsdk.auth.code2Session(params.code);
    
    // 获取用户信息
    const userInfo = await wxsdk.user.getUserInfo(
      tokenData.access_token,
      tokenData.openid
    );
    
    return userInfo;
  }
}
```

## 错误处理

SDK 会抛出包含微信错误码和错误信息的异常：

```typescript
try {
  const tokenData = await wxsdk.auth.code2Session('INVALID_CODE');
} catch (error) {
  console.error(error.message); // 微信 API 错误: invalid code (错误码: 40029)
}
```

## 类型定义

SDK 提供完整的 TypeScript 类型定义，可以直接导入使用：

```typescript
import type { 
  AccessTokenResponse, 
  UserInfo, 
  WeChatScope 
} from '@wechat/oauth-sdk';
```