import { HttpClient } from './HttpClient';
export declare abstract class BaseModule {
    protected readonly appId: string;
    protected readonly appSecret: string;
    protected readonly httpClient: HttpClient;
    constructor(appId: string, appSecret: string, httpClient: HttpClient);
    protected validateParams(params: Record<string, any>, requiredKeys: string[]): void;
    protected cleanParams(params: Record<string, any>): Record<string, any>;
}
