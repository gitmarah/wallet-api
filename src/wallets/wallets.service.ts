import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';

export interface Wallet {
  id: string;
  owner: string;
  balance: number;
  createdAt: Date;
}

@Injectable()
export class WalletsService {
  private readonly wallets = new Map<string, Wallet>();

  create(owner: string) {
    if(!owner) throw new BadRequestException("Owner for wallet is required!");
    const newWallet = {
      id: randomUUID(),
      owner,
      balance: 0,
      createdAt: new Date(),
    }
    this.wallets.set(newWallet.id, newWallet);
    return newWallet;
  }

  findOne(id: string) {
    const foundWallet = this.wallets.get(id);
    if(!foundWallet) throw new NotFoundException("Wallet not found!");
    return foundWallet;
  }
}