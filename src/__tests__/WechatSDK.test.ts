import { describe, expect, test, beforeEach } from "bun:test";
import { WechatSDK } from "../core/WechatSDK";
import { WeChatScope } from "../types/auth";

describe("WechatSDK", () => {
  let sdk: WechatSDK;
  const testAppId = process.env.APPID!;
  const testAppSecret = process.env.APP_SECRET!;

  beforeEach(() => {
    sdk = new WechatSDK(testAppId, testAppSecret);
  });

  describe("初始化", () => {
    test("应该正确初始化 SDK 实例", () => {
      expect(sdk).toBeDefined();
      expect(sdk.auth).toBeDefined();
      expect(sdk.user).toBeDefined();
      expect(sdk.utils).toBeDefined();
    });

    test("应该正确获取 App ID", () => {
      expect(sdk.getAppId()).toBe(testAppId);
    });

    test("缺少 appId 应该抛出错误", () => {
      expect(() => new WechatSDK("", testAppSecret)).toThrow(
        "appId 和 appSecret 是必需的"
      );
    });

    test("缺少 appSecret 应该抛出错误", () => {
      expect(() => new WechatSDK(testAppId, "")).toThrow(
        "appId 和 appSecret 是必需的"
      );
    });

    test("应该支持静态创建方法", () => {
      const sdkStatic = WechatSDK.create(testAppId, testAppSecret);
      expect(sdkStatic).toBeDefined();
      expect(sdkStatic.getAppId()).toBe(testAppId);
    });

    test("应该支持自定义配置", () => {
      const customSdk = new WechatSDK(testAppId, testAppSecret, {
        baseURL: "https://custom.api.com",
        timeout: 5000,
      });
      expect(customSdk).toBeDefined();
    });
  });

  describe("AuthModule", () => {
    test("应该生成正确的授权 URL", () => {
      const authUrl = sdk.auth.getAuthURL({
        redirectUri: "https://example.com/callback",
        scope: WeChatScope.USERINFO,
        state: "test_state",
      });

      expect(authUrl).toContain(
        "https://open.weixin.qq.com/connect/oauth2/authorize"
      );
      expect(authUrl).toContain(`appid=${testAppId}`);
      expect(authUrl).toContain(
        "redirect_uri=https%3A%2F%2Fexample.com%2Fcallback"
      );
      expect(authUrl).toContain("response_type=code");
      expect(authUrl).toContain(`scope=${WeChatScope.USERINFO}`);
      expect(authUrl).toContain("state=test_state");
      expect(authUrl).toContain("#wechat_redirect");
    });

    test("getAuthURL 缺少 redirectUri 应该抛出错误", () => {
      expect(() => sdk.auth.getAuthURL({} as any)).toThrow(
        "缺少必需参数: redirectUri"
      );
    });

    test("默认 scope 应该是 snsapi_base", () => {
      const authUrl = sdk.auth.getAuthURL({
        redirectUri: "https://example.com/callback",
      });
      expect(authUrl).toContain(`scope=${WeChatScope.BASE}`);
    });
  });

  describe("UtilsModule", () => {
    test("应该正确解析回调 URL", () => {
      const url =
        "https://example.com/callback?code=test_code&state=test_state";
      const params = sdk.utils.parseCallback(url);

      expect(params.code).toBe("test_code");
      expect(params.state).toBe("test_state");
      expect(params.error).toBeUndefined();
    });

    test("应该正确解析错误回调", () => {
      const url = "https://example.com/callback?error=access_denied";
      const params = sdk.utils.parseCallback(url);

      expect(params.error).toBe("access_denied");
      expect(params.code).toBeUndefined();
    });

    test("应该正确检测微信浏览器", () => {
      const wechatUA =
        "Mozilla/5.0 (iPhone; CPU iPhone OS 13_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 MicroMessenger/7.0.15(0x17000f27) NetType/WIFI Language/zh_CN";
      expect(sdk.utils.isWeChatBrowser(wechatUA)).toBe(true);

      const chromeUA =
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36";
      expect(sdk.utils.isWeChatBrowser(chromeUA)).toBe(false);
    });

    test("应该生成指定长度的随机字符串", () => {
      const randomStr = sdk.utils.generateRandomString(32);
      expect(randomStr).toHaveLength(32);
      expect(randomStr).toMatch(/^[A-Za-z0-9]+$/);
    });

    test("应该验证 OpenID 格式", () => {
      expect(sdk.utils.isValidOpenId("o6_bmjrPTlm6_2sgVt7hMZOPfL2M")).toBe(
        true
      );
      expect(sdk.utils.isValidOpenId("invalid_openid")).toBe(false);
      expect(sdk.utils.isValidOpenId("o6_bmjrPTlm6_2sgVt7hMZOPfL2")).toBe(
        false
      );
    });

    test("应该验证 UnionID 格式", () => {
      expect(sdk.utils.isValidUnionId("o6_bmasdasdsad6_2sgVt7hMZOPfL")).toBe(
        true
      );
      expect(sdk.utils.isValidUnionId("invalid_unionid")).toBe(false);
    });

    test("应该正确格式化头像 URL", () => {
      const originalUrl =
        "http://wx.qlogo.cn/mmopen/g3MonUZtNHkdmzicIlibx6iaFqAc56vxLSUfpb6n5WKSYVY0ChQKkiaJSgQ1dZuTOgvLLrhJbERQQ4eMsv84eavHiaiceqxibJxCfHe/0";

      expect(sdk.utils.formatAvatarUrl(originalUrl, 46)).toBe(
        "http://wx.qlogo.cn/mmopen/g3MonUZtNHkdmzicIlibx6iaFqAc56vxLSUfpb6n5WKSYVY0ChQKkiaJSgQ1dZuTOgvLLrhJbERQQ4eMsv84eavHiaiceqxibJxCfHe/46"
      );

      expect(sdk.utils.formatAvatarUrl(originalUrl)).toBe(
        "http://wx.qlogo.cn/mmopen/g3MonUZtNHkdmzicIlibx6iaFqAc56vxLSUfpb6n5WKSYVY0ChQKkiaJSgQ1dZuTOgvLLrhJbERQQ4eMsv84eavHiaiceqxibJxCfHe/132"
      );

      expect(sdk.utils.formatAvatarUrl("")).toBe("");
    });

    test("应该正确进行 Base64 URL 编码解码", () => {
      const originalStr = "Hello, 微信 SDK!";
      const encoded = sdk.utils.base64UrlEncode(originalStr);
      const decoded = sdk.utils.base64UrlDecode(encoded);

      expect(encoded).not.toContain("+");
      expect(encoded).not.toContain("/");
      expect(encoded).not.toContain("=");
      expect(decoded).toBe(originalStr);
    });
  });
});
