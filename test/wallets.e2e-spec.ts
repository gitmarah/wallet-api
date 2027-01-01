import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { AppModule } from '../src/app.module.js';

describe('Wallets', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    const module = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = module.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('creates a wallet with a balance of 0', async () => {
    const response = await request(app.getHttpServer())
      .post('/wallets')
      .send({ owner: 'Aminata' });

    expect(response.status).toBe(201);
    expect(response.body.balance).toBe(0);
  });

  it('gets a wallet with wrong id', async () => {
    const response = await request(app.getHttpServer()).get('/wallets/nothing');

    expect(response.status).toBe(400);
  });

  it('attack balance of 10000000', async () => {
    const response = await request(app.getHttpServer())
      .post('/wallets')
      .send({ owner: 'Bokari', balance: 10000000 });

    expect(response.status).toBe(400);
  });

  it('wallet owner is a number - 123', async () => {
    const response = await request(app.getHttpServer())
      .post('/wallets')
      .send({ owner: 123 });
    expect(response.status).toBe(400);
  });

  it('creates a wallet, then gets it by its id', async () => {
    const created = await request(app.getHttpServer())
      .post('/wallets')
      .send({ owner: 'Sandy' });
  
    const found = await request(app.getHttpServer())
      .get(`/wallets/${created.body.id}`);
  
    expect(found.status).toBe(200);
    expect(found.body.owner).toBe('Sandy');
  });
});
