# NPM 发布指南

## 发布前检查清单

### 1. 代码准备
- [ ] 所有功能开发完成
- [ ] 所有测试通过 (`bun test`)
- [ ] 代码构建成功 (`bun run build`)
- [ ] 无 TypeScript 错误

### 2. 文档准备
- [ ] README.md 更新完整
- [ ] API 文档完整
- [ ] LICENSE 文件存在
- [ ] package.json 信息准确

### 3. 版本管理
- [ ] 版本号符合语义化版本规范
- [ ] CHANGELOG 更新（如有）
- [ ] Git 仓库已提交所有更改

## 发布步骤

### 首次发布

1. **注册 NPM 账号**（如果还没有）
   ```bash
   npm adduser
   # 或访问 https://www.npmjs.com/signup
   ```

2. **登录 NPM**
   ```bash
   npm login
   # 输入用户名、密码和邮箱
   ```

3. **验证登录状态**
   ```bash
   npm whoami
   ```

4. **检查包名是否可用**
   ```bash
   npm view @neyric/wechat-sdk
   # 如果显示 404 错误，说明包名可用
   ```

5. **本地测试发布内容**
   ```bash
   # 查看将要发布的文件
   npm pack --dry-run
   
   # 或查看包的详细信息
   npm publish --dry-run
   ```

6. **构建项目**
   ```bash
   bun run build
   ```

7. **发布到 NPM**
   ```bash
   npm publish
   ```

### 更新版本

1. **更新版本号**
   ```bash
   # 补丁版本 (1.0.0 -> 1.0.1)
   npm version patch
   
   # 次版本 (1.0.0 -> 1.1.0)
   npm version minor
   
   # 主版本 (1.0.0 -> 2.0.0)
   npm version major
   ```

2. **构建并发布**
   ```bash
   bun run build
   npm publish
   ```

## 发布后验证

1. **检查 NPM 页面**
   访问 https://www.npmjs.com/package/@neyric/wechat-sdk

2. **测试安装**
   ```bash
   # 在新目录测试安装
   mkdir test-install
   cd test-install
   npm init -y
   npm install @neyric/wechat-sdk
   ```

3. **验证使用**
   ```javascript
   // test.js
   const { WechatSDK } = require('@neyric/wechat-sdk');
   // 或 ESM
   import { WechatSDK } from '@neyric/wechat-sdk';
   
   const sdk = new WechatSDK('test', 'test');
   console.log('SDK 加载成功');
   ```

## 常见问题

### 1. 包名已存在
如果 `@neyric/wechat-sdk` 已被占用，需要修改包名：
- 在 package.json 中修改 `name` 字段
- 可以使用其他名称，如 `@neyric/wx-sdk`

### 2. 发布权限问题
确保：
- 已登录正确的 NPM 账号
- 账号邮箱已验证
- 如果是作用域包，确保有发布权限

### 3. 发布失败
检查：
- 网络连接是否正常
- NPM registry 是否正确（应该是 https://registry.npmjs.org/）
- 版本号是否已存在

### 4. 设置 NPM 镜像源
如果使用了淘宝镜像，发布前需要切换回官方源：
```bash
# 查看当前源
npm config get registry

# 切换到官方源
npm config set registry https://registry.npmjs.org/

# 发布后可以切换回淘宝源
npm config set registry https://registry.npmmirror.com/
```

## 版本管理建议

- **1.0.0** - 首次稳定版本发布
- **1.0.x** - 修复 bug，向后兼容
- **1.x.0** - 新增功能，向后兼容
- **x.0.0** - 重大更改，可能不兼容

## 发布标签

可以使用标签发布测试版本：
```bash
# 发布 beta 版本
npm publish --tag beta

# 用户安装 beta 版本
npm install @neyric/wechat-sdk@beta
```

## 撤销发布

如果需要撤销发布（24小时内）：
```bash
npm unpublish @neyric/wechat-sdk@1.0.0
```

注意：撤销发布应谨慎使用，建议发布新版本修复问题而不是撤销。