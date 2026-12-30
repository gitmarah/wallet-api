import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { WalletsModule } from './wallets/wallets.module.js';

@Module({
  imports: [WalletsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
