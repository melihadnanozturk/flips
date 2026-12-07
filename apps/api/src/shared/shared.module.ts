import { Global, Module } from '@nestjs/common';
import { ConfigModule } from './config/config.module.js';
import { createDrizzleProvider } from './database/drizzle.js';
import { DatabaseHealth } from './database/database-health.provider.js';
import { InProcessEventBus } from './events/in-process-event-bus.js';
import { EVENT_BUS } from './events/event-bus.interface.js';
import { UuidIdGenerator, ID_GENERATOR } from './id/id-generator.interface.js';
import { SystemClock, CLOCK } from './clock/clock.interface.js';

@Global()
@Module({
  imports: [ConfigModule],
  providers: [
    createDrizzleProvider(),
    DatabaseHealth,
    { provide: EVENT_BUS, useClass: InProcessEventBus },
    { provide: ID_GENERATOR, useClass: UuidIdGenerator },
    { provide: CLOCK, useClass: SystemClock },
  ],
  exports: [
    ConfigModule,
    createDrizzleProvider().provide,
    DatabaseHealth,
    EVENT_BUS,
    ID_GENERATOR,
    CLOCK,
  ],
})
export class SharedModule {}
