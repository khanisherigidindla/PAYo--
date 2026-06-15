import { Controller, Post, Get, Body, Param, Query, UseGuards, Req } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiParam, ApiQuery } from '@nestjs/swagger';

import { TransactionsService } from './transactions.service';
import { SendTransactionDto, TransactionListDto } from './dto/transaction.dto';
import { JwtAuthGuard } from '../common/guards/auth.guard';

@ApiTags('transactions')
@ApiBearerAuth()
@Controller('transactions')
@UseGuards(JwtAuthGuard)
export class TransactionsController {
  constructor(private transactionsService: TransactionsService) {}

  @Post('send')
  @ApiOperation({ summary: 'Send transaction' })
  async send(@Req() req: any, @Body() dto: SendTransactionDto) {
    return this.transactionsService.sendTransaction(req.user.userId, dto);
  }

  @Get('list')
  @ApiOperation({ summary: 'List user transactions' })
  @ApiQuery({ name: 'page', required: false })
  @ApiQuery({ name: 'limit', required: false })
  async list(@Req() req: any, @Query() query: TransactionListDto) {
    return this.transactionsService.getTransactions(req.user.userId, query.page, query.limit);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get transaction details' })
  @ApiParam({ name: 'id' })
  async get(@Param('id') id: string) {
    return this.transactionsService.getTransaction(id);
  }
}

