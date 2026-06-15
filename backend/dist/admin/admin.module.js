"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const jwt_1 = require("@nestjs/jwt");
const passport_1 = require("@nestjs/passport");
const admin_auth_controller_1 = require("./admin-auth.controller");
const admin_controller_1 = require("./admin.controller");
const admin_auth_service_1 = require("./admin-auth.service");
const admin_jwt_strategy_1 = require("./strategies/admin-jwt.strategy");
const admin_user_entity_1 = require("./entities/admin-user.entity");
const kyc_module_1 = require("../kyc/kyc.module");
const wallet_module_1 = require("../wallet/wallet.module");
let AdminModule = class AdminModule {
};
exports.AdminModule = AdminModule;
exports.AdminModule = AdminModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([admin_user_entity_1.AdminUser]),
            passport_1.PassportModule,
            jwt_1.JwtModule.register({
                secret: process.env.ADMIN_JWT_SECRET,
                signOptions: { expiresIn: '24h' },
            }),
            kyc_module_1.KycModule,
            wallet_module_1.WalletModule,
        ],
        controllers: [admin_auth_controller_1.AdminAuthController, admin_controller_1.AdminController],
        providers: [admin_auth_service_1.AdminAuthService, admin_jwt_strategy_1.AdminJwtStrategy],
    })
], AdminModule);
//# sourceMappingURL=admin.module.js.map