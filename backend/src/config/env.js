import dotenv from 'dotenv';

dotenv.config();

const required = ['PORT', 'SCRAPINGBEE_API_KEY', 'DATABASE_URL'];

for (const key of required) {
  if (!process.env[key]) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
}

export const env = {
  port: Number(process.env.PORT || 4000),
  nodeEnv: process.env.NODE_ENV || 'development',
  scrapingBeeApiKey: process.env.SCRAPINGBEE_API_KEY,
  databaseUrl: process.env.DATABASE_URL,
  cacheTtlSeconds: Number(process.env.CACHE_TTL_SECONDS || 300),
  requestTimeoutMs: Number(process.env.REQUEST_TIMEOUT_MS || 25000),
  maxRetries: Number(process.env.MAX_RETRIES || 3)
};
