import { Module, StandardSchemaValidationPipe } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { WalletsModule } from './wallets/wallets.module.js';
import { DatabaseModule } from './database/database.module.js';
import { APP_PIPE } from '@nestjs/core';

@Module({
  imports: [WalletsModule, DatabaseModule],
  controllers: [AppController],
  providers: [AppService, { provide: APP_PIPE, useClass: StandardSchemaValidationPipe }],
})
export class AppModule {}
