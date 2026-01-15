import { Module } from '@nestjs/common';
import { TransactionsController } from './transactions.controller';
import { TransactionsService } from './transactions.service';
import { DbService } from 'src/db/db.service';

@Module({
  controllers: [TransactionsController],
  providers: [TransactionsService, DbService]
})
export class TransactionsModule {}
