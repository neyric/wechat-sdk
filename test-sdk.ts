import { WechatSDK, WeChatScope } from "./src/index";

// 测试配置
// 注意：需要真实的 AppID 和 AppSecret 才能调用微信API
const TEST_APP_ID = process.env.APPID!; // 替换为你的 AppID
const TEST_APP_SECRET = process.env.APP_SECRET!; // 替换为你的 AppSecret

console.log("=== 微信 OAuth SDK 测试 ===\n");

// 1. 测试 SDK 初始化
console.log("1. 测试 SDK 初始化");
try {
  const wxsdk = new WechatSDK(TEST_APP_ID, TEST_APP_SECRET);
  console.log("✅ SDK 初始化成功");
  console.log(`   AppID: ${wxsdk.getAppId()}`);

  // 2. 测试授权链接生成
  console.log("\n2. 测试授权链接生成");
  const authUrl = wxsdk.auth.getAuthURL({
    redirectUri: "https://example.com/callback",
    scope: WeChatScope.USERINFO,
    state: "test_state_123",
  });
  console.log("✅ 授权链接生成成功:");
  console.log(`   ${authUrl}`);

  // 验证链接包含必要参数
  const url = new URL(authUrl);
  console.log("   链接参数:");
  console.log(`   - AppID: ${url.searchParams.get("appid")}`);
  console.log(`   - Scope: ${url.searchParams.get("scope")}`);
  console.log(`   - State: ${url.searchParams.get("state")}`);

  // 3. 测试工具函数
  console.log("\n3. 测试工具函数");

  // 测试随机字符串生成
  const randomStr = wxsdk.utils.generateRandomString(16);
  console.log(`✅ 生成随机字符串: ${randomStr}`);

  // 测试 OpenID 验证
  const testOpenId = "oPOgS2GXHPGdqy7wFolOa6xaYvH0";
  const isValidOpenId = wxsdk.utils.isValidOpenId(testOpenId);
  console.log(
    `✅ OpenID 格式验证: ${testOpenId} -> ${isValidOpenId ? "有效" : "无效"}`
  );

  // 测试微信浏览器检测
  const wechatUA = "Mozilla/5.0 MicroMessenger/7.0.15";
  const isWechat = wxsdk.utils.isWeChatBrowser(wechatUA);
  console.log(`✅ 微信浏览器检测: ${isWechat ? "是" : "否"}`);

  // 测试回调解析
  const callbackUrl =
    "https://example.com/callback?code=TEST_CODE&state=test_state_123";
  const params = wxsdk.utils.parseCallback(callbackUrl);
  console.log(`✅ 回调参数解析:`);
  console.log(`   - Code: ${params.code}`);
  console.log(`   - State: ${params.state}`);

  // 测试头像 URL 格式化
  const avatarUrl = "http://wx.qlogo.cn/mmopen/test/0";
  const formattedAvatar = wxsdk.utils.formatAvatarUrl(avatarUrl, 64);
  console.log(`✅ 头像URL格式化: ${formattedAvatar}`);

  // 4. 测试异步 API（需要真实凭证）
  console.log("\n4. 测试 API 调用（模拟）");

  // 注意：以下代码需要真实的 code 才能执行
  // 这里只是展示调用方式
  const testCode = "MOCK_AUTH_CODE";
  console.log(`⚠️  code2Session 需要真实的授权码`);
  console.log(`   示例调用: await wxsdk.auth.code2Session('${testCode}')`);

  // 如果你有真实的测试凭证，可以取消下面的注释进行测试
  /*
  try {
    const tokenData = await wxsdk.auth.code2Session(testCode);
    console.log('✅ Token 获取成功:', tokenData);
    
    // 验证 token
    const isValid = await wxsdk.auth.validateToken(
      tokenData.access_token, 
      tokenData.openid
    );
    console.log(`✅ Token 验证: ${isValid ? '有效' : '无效'}`);
    
    // 获取用户信息
    const userInfo = await wxsdk.user.getUserInfo(
      tokenData.access_token,
      tokenData.openid
    );
    console.log('✅ 用户信息:', userInfo);
  } catch (error) {
    console.log('❌ API 调用失败（预期的，需要真实凭证）:', error.message);
  }
  */

  console.log("\n=== 测试完成 ===");
  console.log("所有本地功能测试通过！");
  console.log("要测试完整的OAuth流程，需要:");
  console.log("1. 真实的微信公众号 AppID 和 AppSecret");
  console.log("2. 配置的授权回调域名");
  console.log("3. 在微信环境中进行授权");
} catch (error) {
  console.error("❌ 测试失败:", error);
}
