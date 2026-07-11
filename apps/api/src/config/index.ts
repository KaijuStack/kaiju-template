import { readFileSync } from 'node:fs';

export const isDev = process.env.APP_ENV === 'development';

export const corsDevConfig = {
  credentials: true,
  origin: 'http://localhost:5173',
};

export const postgresConfig = {
  host: process.env.POSTGRES_HOST || 'localhost',
  user: process.env.POSTGRES_USER || 'root',
  password: process.env.POSTGRES_PASSWORD || 'root',
  database: 'kaigen',
  port: 5432,
  // Local Postgres has no TLS; everywhere else require a *verified* connection
  // (never disable verification — that allows MITM). Provide the DB CA via
  // PGSSLROOTCERT when the managed provider isn't on a public root.
  ssl:
    !process.env.APP_ENV || isDev
      ? false
      : {
          rejectUnauthorized: true,
          ...(process.env.PGSSLROOTCERT
            ? { ca: readFileSync(process.env.PGSSLROOTCERT, 'utf8') }
            : {}),
        },
};
