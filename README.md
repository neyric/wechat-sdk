# wechat-oauth-sdk

[![npm version](https://img.shields.io/npm/v/wechat-oauth-sdk.svg)](https://www.npmjs.com/package/wechat-oauth-sdk)
[![license](https://img.shields.io/npm/l/wechat-oauth-sdk.svg)](https://github.com/yourusername/wechat-oauth-sdk/blob/main/LICENSE)

一个简单易用的微信服务号 OAuth SDK，提供完整的网页授权功能，使用 TypeScript 编写，支持 ESM 和 CommonJS。

## 特性

- 🚀 **简单易用** - 清晰的 API 设计，开箱即用
- 📦 **双格式支持** - 同时支持 ESM 和 CommonJS
- 🔒 **类型安全** - 完整的 TypeScript 类型定义
- ⚡ **轻量级** - 无外部依赖，体积小巧
- 🛠️ **模块化** - 按功能模块组织，按需使用
- ✅ **测试覆盖** - 完整的单元测试

## 安装

```bash
npm install wechat-oauth-sdk
# 或
yarn add wechat-oauth-sdk
# 或
pnpm add wechat-oauth-sdk
# 或
bun add wechat-oauth-sdk
```

## 快速开始

```typescript
import { WechatSDK, WeChatScope } from 'wechat-oauth-sdk';

// 初始化 SDK
const wxsdk = new WechatSDK('your_app_id', 'your_app_secret');

// 生成授权链接
const authUrl = wxsdk.auth.getAuthURL({
  redirectUri: 'https://your-domain.com/callback',
  scope: WeChatScope.USERINFO,
  state: 'custom_state'
});

// 处理回调
const params = wxsdk.utils.parseCallback(callbackUrl);
if (params.code) {
  // 获取 access_token
  const tokenData = await wxsdk.auth.code2Session(params.code);
  
  // 获取用户信息
  const userInfo = await wxsdk.user.getUserInfo(
    tokenData.access_token,
    tokenData.openid
  );
}
```

## 功能模块
### 授权模块 (auth)
- `getAuthURL()` - 生成授权链接
- `code2Session()` - code 换取 access_token
- `refreshToken()` - 刷新访问令牌
- `validateToken()` - 验证令牌有效性

### 用户模块 (user)
- `getUserInfo()` - 获取用户信息

### 工具模块 (utils)
- `parseCallback()` - 解析回调参数
- `isWeChatBrowser()` - 检测微信浏览器
- `generateRandomString()` - 生成随机字符串
- `isValidOpenId()` - 验证 OpenID 格式
- `formatAvatarUrl()` - 格式化头像 URL

### 第一期微信 API 映射

| 微信 API 端点 | SDK 方法 | 功能 |
|---------------|----------|------|
| `/connect/oauth2/authorize` | `auth.getAuthURL()` | 构建授权链接 |
| `/sns/oauth2/access_token` | `auth.code2Session()` | code 换取 token |
| `/sns/oauth2/refresh_token` | `auth.refreshToken()` | 刷新 access_token |
| `/sns/auth` | `auth.validateToken()` | 验证 token 有效性 |
| `/sns/userinfo` | `user.getUserInfo()` | 获取用户信息 |

### 后续计划 (第二期+)
- **消息推送模块**：`wxsdk.message.sendText()`, `wxsdk.message.sendImage()` 等
- **菜单管理模块**：`wxsdk.menu.create()`, `wxsdk.menu.delete()` 等  
- **素材管理模块**：`wxsdk.media.upload()`, `wxsdk.media.download()` 等
- **用户管理模块**：`wxsdk.user.getList()`, `wxsdk.user.updateRemark()` 等
- **服务号管理**：`wxsdk.account.getInfo()`, `wxsdk.qrcode.create()` 等

### 第一期使用场景
- Node.js 后端服务的微信登录功能
- Express/Koa 等 Web 框架的微信授权中间件
- 微信公众号网页应用的用户身份验证

## 项目结构

```
wechat-oauth-sdk/
├── src/
│   ├── index.ts              # 导出 WechatSDK
│   ├── core/
│   │   ├── WechatSDK.ts      # 主类定义
│   │   ├── BaseModule.ts     # 模块基类
│   │   └── HttpClient.ts     # HTTP 客户端
│   ├── modules/
│   │   ├── AuthModule.ts     # 授权模块
│   │   ├── UserModule.ts     # 用户模块
│   │   └── UtilsModule.ts    # 工具模块
│   ├── types/
│   │   ├── auth.ts           # 授权类型
│   │   ├── user.ts           # 用户类型
│   │   └── common.ts         # 通用类型
│   └── __tests__/
├── lib/                      # 构建输出
└── package.json
```

## 类设计架构

### 使用方式
```typescript
const wxsdk = new WechatSDK(appId, appSecret);

// 授权相关
wxsdk.auth.getAuthURL(params);
wxsdk.auth.code2Session(code);
wxsdk.auth.refreshToken(refreshToken);
wxsdk.auth.validateToken(token, openid);

// 用户信息
wxsdk.user.getUserInfo(token, openid);

// 工具方法
wxsdk.utils.parseCallback(url);
wxsdk.utils.isWeChatBrowser();
```

### 主类结构
```typescript
export class WechatSDK {
  private readonly appId: string;
  private readonly appSecret: string;
  
  public readonly auth: AuthModule;
  public readonly user: UserModule;
  public readonly utils: UtilsModule;
  
  constructor(appId: string, appSecret: string, config?: SDKConfig) {
    // 初始化模块
  }
}
```

## 核心功能

### AuthModule
- `getAuthURL()` - 构建授权链接
- `code2Session()` - code 换取 access_token
- `refreshToken()` - 刷新访问令牌
- `validateToken()` - 验证令牌有效性

### UserModule
- `getUserInfo()` - 获取用户基本信息

### UtilsModule
- `parseCallback()` - 解析回调 URL 参数
- `isWeChatBrowser()` - 微信浏览器检测

## 关键类型定义

```typescript
export interface SDKConfig {
  baseURL?: string;
  timeout?: number;
}

export enum WeChatScope {
  BASE = 'snsapi_base',
  USERINFO = 'snsapi_userinfo'
}

export interface AccessTokenResponse {
  access_token: string;
  expires_in: number;
  refresh_token: string;
  openid: string;
  scope: string;
  unionid?: string;
}

export interface UserInfo {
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

## 开发流程

### 阶段一：环境搭建 (1天)
- [ ] 使用 Bun 初始化项目
- [ ] 配置 TypeScript 和 ESLint
- [ ] 设置构建脚本

### 阶段二：核心开发 (3-4天)
- [ ] 实现 WechatSDK 主类
- [ ] 开发 AuthModule、UserModule、UtilsModule
- [ ] 完善类型定义和错误处理

### 阶段三：测试 (1-2天)
- [ ] 单元测试覆盖主要功能
- [ ] 集成测试验证完整流程

### 阶段四：发布 (1天)
- [ ] 完善文档和使用示例
- [ ] 构建 ESM/CJS 格式
- [ ] 发布到 NPM

## 技术选型

- **运行时**: Bun (开发) / Node.js (运行)
- **构建**: Bun build (ESM + CJS 输出)
- **测试**: bun test
- **HTTP**: 内置 fetch API
- **类型**: TypeScript strict mode