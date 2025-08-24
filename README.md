# 微信服务号 API SDK 开发计划 (第一期: OAuth 模块)

## 项目目标

创建一个完整的微信服务号 API SDK，提供所有服务号 API 的 TypeScript 封装。**第一期专注于网页授权 (OAuth) 功能**，后续将扩展到消息推送、菜单管理、素材管理、用户管理等完整 API 覆盖。

### 第一期范围：OAuth 模块
- **网页授权流程**：生成授权链接 → 获取 code → 换取 access_token → 获取用户信息
- **令牌管理**：access_token 刷新和验证
- **用户信息获取**：支持 snsapi_base 和 snsapi_userinfo 两种授权范围
- **工具函数**：微信浏览器检测、URL 参数解析等辅助功能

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