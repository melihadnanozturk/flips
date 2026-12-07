import { Injectable, Inject, type OnApplicationShutdown } from '@nestjs/common';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { DRIZZLE } from './drizzle.js';
import { sql } from 'drizzle-orm';

@Injectable()
export class DatabaseHealth implements OnApplicationShutdown {
  constructor(@Inject(DRIZZLE) private db: NodePgDatabase) {}

  async ping(): Promise<boolean> {
    try {
      await this.db.execute(sql`SELECT 1`);
      return true;
    } catch {
      return false;
    }
  }

  async onApplicationShutdown() {
    // Pool cleanup handled by drizzle-orm
  }
}
