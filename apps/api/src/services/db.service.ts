import { Pool } from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';

import { postgresConfig } from 'config';

import * as schema from 'db';

const pool = new Pool(postgresConfig);
// `casing: 'snake_case'` matches drizzle.config.ts so camelCase schema keys map
// to snake_case columns at runtime (not just in generated migrations).
const db = drizzle(pool, { schema, casing: 'snake_case' });

export default db;
