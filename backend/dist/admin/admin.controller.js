"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const admin_guard_1 = require("./guards/admin.guard");
const admin_dto_1 = require("./dto/admin.dto");
const kyc_service_1 = require("../kyc/kyc.service");
const wallet_service_1 = require("../wallet/wallet.service");
const auth_service_1 = require("../auth/auth.service");
let AdminController = class AdminController {
    constructor(kycService, walletService, authService) {
        this.kycService = kycService;
        this.walletService = walletService;
        this.authService = authService;
    }
    async listUsers(query) {
        return { total: 10, page: query.page, data: [] };
    }
    async approveKyc(id, dto) {
        return this.kycService.updateStatus(id, dto, 'admin-id-stub');
    }
    async freezeWallet(userId) {
        this.walletService.freezeWallet(userId, 'admin-id-stub');
        return { message: 'Wallet frozen' };
    }
    async dashboard() {
        return {
            totalUsers: 100,
            totalTransactions: 500,
            totalVolume: 10000,
        };
    }
    async allTransactions(query) {
        return [];
    }
};
exports.AdminController = AdminController;
__decorate([
    (0, common_1.Get)('users'),
    (0, swagger_1.ApiOperation)({ summary: 'List users' }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [admin_dto_1.ListQueryDto]),
    __metadata("design:returntype", Promise)
], AdminController.prototype, "listUsers", null);
__decorate([
    (0, common_1.Put)('kyc/:id/approve'),
    (0, swagger_1.ApiOperation)({ summary: 'Approve KYC' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, admin_dto_1.UpdateKycDto]),
    __metadata("design:returntype", Promise)
], AdminController.prototype, "approveKyc", null);
__decorate([
    (0, common_1.Put)('wallet/:userId/freeze'),
    (0, swagger_1.ApiOperation)({ summary: 'Freeze wallet' }),
    __param(0, (0, common_1.Param)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AdminController.prototype, "freezeWallet", null);
__decorate([
    (0, common_1.Get)('dashboard'),
    (0, swagger_1.ApiOperation)({ summary: 'Admin dashboard stats' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AdminController.prototype, "dashboard", null);
__decorate([
    (0, common_1.Get)('transactions'),
    (0, swagger_1.ApiOperation)({ summary: 'All transactions' }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [admin_dto_1.ListQueryDto]),
    __metadata("design:returntype", Promise)
], AdminController.prototype, "allTransactions", null);
exports.AdminController = AdminController = __decorate([
    (0, swagger_1.ApiTags)('admin'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.Controller)('admin'),
    (0, common_1.UseGuards)(admin_guard_1.AdminGuard),
    __metadata("design:paramtypes", [kyc_service_1.KycService,
        wallet_service_1.WalletService,
        auth_service_1.AuthService])
], AdminController);
//# sourceMappingURL=admin.controller.js.map