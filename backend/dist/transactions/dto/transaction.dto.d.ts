export declare class SendTransactionDto {
    toWalletAddress: string;
    amount: number;
    pin: string;
}
export declare class TransactionListDto {
    status?: string;
    page?: number;
    limit?: number;
}
