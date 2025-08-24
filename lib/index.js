var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __moduleCache = /* @__PURE__ */ new WeakMap;
var __toCommonJS = (from) => {
  var entry = __moduleCache.get(from), desc;
  if (entry)
    return entry;
  entry = __defProp({}, "__esModule", { value: true });
  if (from && typeof from === "object" || typeof from === "function")
    __getOwnPropNames(from).map((key) => !__hasOwnProp.call(entry, key) && __defProp(entry, key, {
      get: () => from[key],
      enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
    }));
  __moduleCache.set(from, entry);
  return entry;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, {
      get: all[name],
      enumerable: true,
      configurable: true,
      set: (newValue) => all[name] = () => newValue
    });
};

// src/index.ts
var exports_src = {};
__export(exports_src, {
  default: () => src_default,
  WechatSDK: () => WechatSDK,
  WeChatScope: () => WeChatScope,
  UtilsModule: () => UtilsModule,
  UserSex: () => UserSex,
  UserModule: () => UserModule,
  HttpClient: () => HttpClient,
  BaseModule: () => BaseModule,
  AuthModule: () => AuthModule
});
module.exports = __toCommonJS(exports_src);

// src/core/HttpClient.ts
class HttpClient {
  baseURL;
  timeout;
  constructor(config = {}) {
    this.baseURL = config.baseURL || "https://api.weixin.qq.com";
    this.timeout = config.timeout || 30000;
  }
  async request(url, options = {}) {
    const { method = "GET", params, data, headers = {} } = options;
    let requestURL = url.startsWith("http") ? url : `${this.baseURL}${url}`;
    if (params && Object.keys(params).length > 0) {
      const queryString = new URLSearchParams(params).toString();
      requestURL += `?${queryString}`;
    }
    const controller = new AbortController;
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);
    try {
      const response = await fetch(requestURL, {
        method,
        headers: {
          "Content-Type": "application/json",
          ...headers
        },
        body: data ? JSON.stringify(data) : undefined,
        signal: controller.signal
      });
      clearTimeout(timeoutId);
      const responseData = await response.json();
      if (responseData.errcode && responseData.errcode !== 0) {
        throw new Error(`微信 API 错误: ${responseData.errmsg} (错误码: ${responseData.errcode})`);
      }
      return responseData;
    } catch (error) {
      clearTimeout(timeoutId);
      if (error instanceof Error) {
        if (error.name === "AbortError") {
          throw new Error(`请求超时 (${this.timeout}ms)`);
        }
        throw error;
      }
      throw new Error("请求失败");
    }
  }
  async get(url, params) {
    return this.request(url, { method: "GET", params });
  }
  async post(url, data, params) {
    return this.request(url, { method: "POST", data, params });
  }
}

// src/core/BaseModule.ts
class BaseModule {
  appId;
  appSecret;
  httpClient;
  constructor(appId, appSecret, httpClient) {
    this.appId = appId;
    this.appSecret = appSecret;
    this.httpClient = httpClient;
  }
  validateParams(params, requiredKeys) {
    for (const key of requiredKeys) {
      if (!params[key]) {
        throw new Error(`缺少必需参数: ${key}`);
      }
    }
  }
  cleanParams(params) {
    const cleaned = {};
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== null && value !== "") {
        cleaned[key] = value;
      }
    }
    return cleaned;
  }
}

// src/types/auth.ts
var WeChatScope;
((WeChatScope2) => {
  WeChatScope2["BASE"] = "snsapi_base";
  WeChatScope2["USERINFO"] = "snsapi_userinfo";
})(WeChatScope ||= {});

// src/modules/AuthModule.ts
class AuthModule extends BaseModule {
  getAuthURL(params) {
    this.validateParams(params, ["redirectUri"]);
    const { redirectUri, scope = "snsapi_base" /* BASE */, state = "" } = params;
    const baseURL = "https://open.weixin.qq.com/connect/oauth2/authorize";
    const urlParams = new URLSearchParams({
      appid: this.appId,
      redirect_uri: redirectUri,
      response_type: "code",
      scope,
      state
    });
    return `${baseURL}?${urlParams.toString()}#wechat_redirect`;
  }
  async code2Session(code) {
    if (!code) {
      throw new Error("缺少必需参数: code");
    }
    const response = await this.httpClient.get("/sns/oauth2/access_token", {
      appid: this.appId,
      secret: this.appSecret,
      code,
      grant_type: "authorization_code"
    });
    return response;
  }
  async refreshToken(refreshToken) {
    if (!refreshToken) {
      throw new Error("缺少必需参数: refreshToken");
    }
    const response = await this.httpClient.get("/sns/oauth2/refresh_token", {
      appid: this.appId,
      refresh_token: refreshToken,
      grant_type: "refresh_token"
    });
    return response;
  }
  async validateToken(accessToken, openid) {
    if (!accessToken || !openid) {
      throw new Error("缺少必需参数: accessToken 或 openid");
    }
    try {
      const response = await this.httpClient.get("/sns/auth", {
        access_token: accessToken,
        openid
      });
      return response.errcode === 0;
    } catch {
      return false;
    }
  }
}

// src/modules/UserModule.ts
class UserModule extends BaseModule {
  async getUserInfo(accessToken, openid, lang = "zh_CN") {
    if (!accessToken || !openid) {
      throw new Error("缺少必需参数: accessToken 或 openid");
    }
    const response = await this.httpClient.get("/sns/userinfo", {
      access_token: accessToken,
      openid,
      lang
    });
    return response;
  }
  async batchGetUserInfo(accessToken, openids) {
    if (!accessToken || !openids || openids.length === 0) {
      throw new Error("缺少必需参数: accessToken 或 openids");
    }
    if (openids.length > 100) {
      throw new Error("单次最多只能获取100个用户信息");
    }
    const userList = openids.map((openid) => ({
      openid,
      lang: "zh_CN"
    }));
    const response = await this.httpClient.post("/cgi-bin/user/info/batchget", { user_list: userList }, { access_token: accessToken });
    return response.user_info_list;
  }
}

// src/modules/UtilsModule.ts
class UtilsModule {
  parseCallback(url) {
    const urlObj = new URL(url);
    const params = {};
    const code = urlObj.searchParams.get("code");
    const state = urlObj.searchParams.get("state");
    const error = urlObj.searchParams.get("error");
    if (code)
      params.code = code;
    if (state)
      params.state = state;
    if (error)
      params.error = error;
    return params;
  }
  isWeChatBrowser(userAgent) {
    const ua = userAgent || (typeof window !== "undefined" ? window.navigator.userAgent : "");
    return /MicroMessenger/i.test(ua);
  }
  generateRandomString(length = 16) {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let result = "";
    for (let i = 0;i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }
  isValidOpenId(openid) {
    return /^o[0-9a-zA-Z_-]{27}$/.test(openid);
  }
  isValidUnionId(unionid) {
    return /^o[0-9a-zA-Z_-]{27,29}$/.test(unionid);
  }
  formatAvatarUrl(headimgurl, size = 132) {
    if (!headimgurl)
      return "";
    return headimgurl.replace(/\/\d+$/, `/${size}`);
  }
  base64UrlEncode(str) {
    return Buffer.from(str).toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
  }
  base64UrlDecode(str) {
    str = (str + "===").slice(0, str.length + str.length % 4);
    return Buffer.from(str.replace(/-/g, "+").replace(/_/g, "/"), "base64").toString();
  }
}

// src/core/WechatSDK.ts
class WechatSDK {
  appId;
  appSecret;
  httpClient;
  auth;
  user;
  utils;
  constructor(appId, appSecret, config) {
    if (!appId || !appSecret) {
      throw new Error("appId 和 appSecret 是必需的");
    }
    this.appId = appId;
    this.appSecret = appSecret;
    this.httpClient = new HttpClient(config);
    this.auth = new AuthModule(appId, appSecret, this.httpClient);
    this.user = new UserModule(appId, appSecret, this.httpClient);
    this.utils = new UtilsModule;
  }
  getAppId() {
    return this.appId;
  }
  static create(appId, appSecret, config) {
    return new WechatSDK(appId, appSecret, config);
  }
}
// src/types/user.ts
var UserSex;
((UserSex2) => {
  UserSex2[UserSex2["UNKNOWN"] = 0] = "UNKNOWN";
  UserSex2[UserSex2["MALE"] = 1] = "MALE";
  UserSex2[UserSex2["FEMALE"] = 2] = "FEMALE";
})(UserSex ||= {});
// src/index.ts
var src_default = WechatSDK;
