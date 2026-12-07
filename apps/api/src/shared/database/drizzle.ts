import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import { ConfigService } from '../config/config.service.js';

export const DRIZZLE = Symbol('DRIZZLE');

export function createDrizzleProvider() {
  return {
    provide: DRIZZLE,
    inject: [ConfigService],
    useFactory: (config: ConfigService) => {
      const pool = new Pool({
        connectionString: config.get('DATABASE_URL'),
      });
      return drizzle(pool);
    },
  };
}
