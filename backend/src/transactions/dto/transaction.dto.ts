import { IsString, IsNumber, Min, IsPositive } from 'class-validator';

export class SendTransactionDto {
  @IsString()
  toWalletAddress: string;

  @IsNumber()
  @Min(0.000000000000000001)
  amount: number;

  @IsString()
  pin: string;
}

export class TransactionListDto {
  @IsString()
  status?: string;

  @IsNumber()
  page?: number = 1;

  @IsNumber()
  limit?: number = 10;
}

