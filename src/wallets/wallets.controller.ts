import { Body, Controller, Post, Get, Param } from '@nestjs/common';
import { type Wallet, WalletsService } from './wallets.service.js';

@Controller('wallets')
export class WalletsController {
  constructor (private readonly walletsService: WalletsService) {}

  @Post()
  createWallet(@Body() body: Wallet) {
    return this.walletsService.create(body.owner);
  }

  @Get('/:id')
  getWallet(@Param("id") id: string) {
    return this.walletsService.findOne(id);
  }
}
