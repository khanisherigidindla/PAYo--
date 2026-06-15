import { QrService } from './qr.service';
export declare class QrController {
    private qrService;
    constructor(qrService: QrService);
    generate(req: any, amount?: number): Promise<import("./entities/qr-code.entity").QrCode>;
    validate(qrData: any): Promise<string>;
}
