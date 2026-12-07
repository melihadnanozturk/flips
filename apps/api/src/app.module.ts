import { Module } from '@nestjs/common';
import { SharedModule } from './shared/shared.module.js';
import { HealthModule } from './health/health.module.js';

@Module({
  imports: [SharedModule, HealthModule],
})
export class AppModule {}
