import { Body, Controller, Post, Get, Param, ParseUUIDPipe } from '@nestjs/common';
import { WalletsService } from './wallets.service.js';
import type CreateWalletDto from './create-wallet.dto.js';
import { createWalletSchema } from './create-wallet.dto.js';

@Controller('wallets')
export class WalletsController {
  constructor (private readonly walletsService: WalletsService) {}

  @Post()
  createWallet(@Body({ schema: createWalletSchema }) body: CreateWalletDto) {
    return this.walletsService.create(body.owner);
  }

  @Get('/:id')
  getWallet(@Param("id", ParseUUIDPipe) id: string) {
    return this.walletsService.findOne(id);
  }
}
