import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { Logger } from '@nestjs/common';
import { AppModule } from './app.module.js';
import { ConfigService } from './shared/config/config.service.js';
import { DomainExceptionFilter } from './shared/errors/domain-exception.filter.js';
import { createRequestIdMiddleware } from './shared/logger/request-id.middleware.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: new Logger(),
  });

  app.setGlobalPrefix('api');
  app.useGlobalFilters(new DomainExceptionFilter());
  app.use(createRequestIdMiddleware());

  const port = app.get(ConfigService).get('PORT');
  await app.listen(port, () => {
    new Logger('NestApplication').log(`Application running on port ${port}`);
  });
  app.enableShutdownHooks();
}

bootstrap();
