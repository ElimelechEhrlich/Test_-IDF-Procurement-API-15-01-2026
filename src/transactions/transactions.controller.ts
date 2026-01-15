import { Body, Controller, Post } from '@nestjs/common';
import { type Purchases, TransactionsService } from './transactions.service';

@Controller('transactions')
export class TransactionsController {
    constructor(private readonly transactionsService: TransactionsService) {}

    @Post('purchase')
    buyEquipment(@Body() body: {purchases: Purchases}) {
        return this.transactionsService.buyEquipment(body.purchases)
    }
}
