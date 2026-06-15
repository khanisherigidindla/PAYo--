import { TransactionsService } from './transactions.service';
import { SendTransactionDto, TransactionListDto } from './dto/transaction.dto';
export declare class TransactionsController {
    private transactionsService;
    constructor(transactionsService: TransactionsService);
    send(req: any, dto: SendTransactionDto): Promise<import("./entities/transaction.entity").Transaction>;
    list(req: any, query: TransactionListDto): Promise<import("./entities/transaction.entity").Transaction[]>;
    get(id: string): Promise<import("./entities/transaction.entity").Transaction>;
}
