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
    language?: string;
}
export declare enum UserSex {
    UNKNOWN = 0,
    MALE = 1,
    FEMALE = 2
}
