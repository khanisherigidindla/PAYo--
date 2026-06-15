import { Strategy } from 'passport-jwt';
declare const AdminJwtStrategy_base: new (...args: any[]) => Strategy;
export declare class AdminJwtStrategy extends AdminJwtStrategy_base {
    constructor();
    validate(payload: any): Promise<{
        adminId: any;
        email: any;
    }>;
}
export {};
