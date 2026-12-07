import { describe, it, expect, beforeAll, afterAll } from '@jest/globals';
import { NestFactory, type INestApplication } from '@nestjs/core';
import request from 'supertest';
import { AppModule } from '../src/app.module.js';
import { DomainExceptionFilter } from '../src/shared/errors/domain-exception.filter.js';
import { createRequestIdMiddleware } from '../src/shared/logger/request-id.middleware.js';
import { healthResponseSchema } from '@flips/contracts';

describe('Health (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    app = await NestFactory.create(AppModule);
    app.setGlobalPrefix('api');
    app.useGlobalFilters(new DomainExceptionFilter());
    app.use(createRequestIdMiddleware());
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('GET /api/health should return 200 with valid response', async () => {
    const response = await request(app.getHttpServer()).get('/api/health');

    expect(response.status).toBe(200);
    const parsed = healthResponseSchema.safeParse(response.body);
    expect(parsed.success).toBe(true);
    expect(response.body.status).toBe('ok');
    expect(response.body.database).toBe('up');
  });

  it('GET /api/health should include x-request-id header', async () => {
    const response = await request(app.getHttpServer()).get('/api/health');

    expect(response.headers['x-request-id']).toBeDefined();
  });

  it('GET /api/health should accept x-request-id header', async () => {
    const customId = 'custom-request-id-123';
    const response = await request(app.getHttpServer())
      .get('/api/health')
      .set('x-request-id', customId);

    expect(response.headers['x-request-id']).toBe(customId);
  });
});
