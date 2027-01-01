import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { Pool } from 'pg';
import { toWalletResponse } from './utils.js';

export interface Wallet {
  id: string;
  owner: string;
  balance: number;
  createdAt: Date;
}

@Injectable()
export class WalletsService {
  constructor(private readonly pool: Pool) {}

  async create(owner: string) {
    const result = await this.pool.query("INSERT INTO wallets (id, owner) VALUES ($1, $2) RETURNING *", [randomUUID(), owner]);
    if(!result.rows[0]) throw new InternalServerErrorException("Unable to create wallet!");
    return toWalletResponse(result.rows[0]);
  }

  async findOne(id: string) {
    const result = await this.pool.query("SELECT * FROM wallets WHERE id = $1", [id]);
    if(!result.rows[0]) throw new NotFoundException("Wallet not found!");
    return toWalletResponse(result.rows[0]);
  }
}