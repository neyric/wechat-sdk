import { WechatSDK, WeChatScope } from '../src/index';

// 初始化 SDK
const wxsdk = new WechatSDK('your_app_id', 'your_app_secret');

// 1. 生成授权链接
const authUrl = wxsdk.auth.getAuthURL({
  redirectUri: 'https://your-domain.com/callback',
  scope: WeChatScope.USERINFO,
  state: wxsdk.utils.generateRandomString()
});
console.log('授权链接:', authUrl);

// 2. 在回调页面处理授权结果
async function handleCallback(callbackUrl: string) {
  // 解析回调参数
  const params = wxsdk.utils.parseCallback(callbackUrl);
  
  if (params.error) {
    console.error('授权失败:', params.error);
    return;
  }
  
  if (!params.code) {
    console.error('缺少授权码');
    return;
  }
  
  try {
    // 使用 code 换取 access_token
    const tokenData = await wxsdk.auth.code2Session(params.code);
    console.log('获取到 token:', tokenData);
    
    // 验证 token 是否有效
    const isValid = await wxsdk.auth.validateToken(
      tokenData.access_token,
      tokenData.openid
    );
    console.log('Token 是否有效:', isValid);
    
    // 获取用户信息
    const userInfo = await wxsdk.user.getUserInfo(
      tokenData.access_token,
      tokenData.openid
    );
    console.log('用户信息:', userInfo);
    
    // 当 token 即将过期时，刷新 token
    const refreshedToken = await wxsdk.auth.refreshToken(tokenData.refresh_token);
    console.log('刷新后的 token:', refreshedToken);
    
  } catch (error) {
    console.error('处理授权回调失败:', error);
  }
}

// 3. 工具函数使用示例
// 检测是否在微信浏览器
if (wxsdk.utils.isWeChatBrowser()) {
  console.log('当前在微信浏览器中');
}

// 验证 OpenID 格式
const openid = 'o6_bmjrPTlm6_2sgVt7hMZOPfL2M';
if (wxsdk.utils.isValidOpenId(openid)) {
  console.log('OpenID 格式正确');
}

// 格式化头像 URL
const avatarUrl = 'http://wx.qlogo.cn/mmopen/.../0';
const smallAvatar = wxsdk.utils.formatAvatarUrl(avatarUrl, 64);
console.log('小尺寸头像:', smallAvatar);