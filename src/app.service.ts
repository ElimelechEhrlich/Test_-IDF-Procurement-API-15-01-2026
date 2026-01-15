
import { Injectable, OnModuleInit } from '@nestjs/common';
import { DbService } from './db/db.service';

@Injectable()
export class AppService implements OnModuleInit {
  constructor(private readonly dbService: DbService){}
  async onModuleInit() {
    console.log(`The module has been initialized.`);
  }
}