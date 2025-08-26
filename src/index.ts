export { WechatSDK } from './core/WechatSDK';
export { HttpClient } from './core/HttpClient';
export { BaseModule } from './core/BaseModule';

export { AuthModule } from './modules/AuthModule';
export { UserModule } from './modules/UserModule';
export { UtilsModule } from './modules/UtilsModule';

export * from './types/common';
export * from './types/auth';
export * from './types/user';
export * from './types/errors';

import { WechatSDK } from './core/WechatSDK';
export default WechatSDK;