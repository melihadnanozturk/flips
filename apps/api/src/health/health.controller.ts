import { Controller, Get, HttpStatus, Res } from '@nestjs/common';
import { DatabaseHealth } from '../shared/database/database-health.provider.js';

@Controller('health')
export class HealthController {
  constructor(private databaseHealth: DatabaseHealth) {}

  @Get()
  async check(@Res() res: unknown) {
    const response = res as { status: (code: number) => { json: (body: unknown) => void } };
    const isDbHealthy = await this.databaseHealth.ping();
    const statusCode = isDbHealthy ? HttpStatus.OK : HttpStatus.SERVICE_UNAVAILABLE;
    const body = {
      status: isDbHealthy ? ('ok' as const) : ('error' as const),
      database: isDbHealthy ? ('up' as const) : ('down' as const),
    };

    response.status(statusCode).json(body);
  }
}
