import axios from 'axios';
import NodeCache from 'node-cache';
import { env } from '../config/env.js';

const BASE_URL = 'https://app.scrapingbee.com/api/v1/';
const cache = new NodeCache({ stdTTL: env.cacheTtlSeconds, checkperiod: 120 });

export async function fetchPage(url, useCache = true) {
  const cacheKey = `raw:${url}`;

  if (useCache) {
    const cached = cache.get(cacheKey);
    if (cached) {
      return { html: cached, fromCache: true };
    }
  }

  const html = await requestWithRetry(url);

  if (useCache) {
    cache.set(cacheKey, html);
  }

  return { html, fromCache: false };
}

async function requestWithRetry(url) {
  let lastError;

  for (let attempt = 1; attempt <= env.maxRetries; attempt += 1) {
    try {
      const response = await axios.get(BASE_URL, {
        params: {
          api_key: env.scrapingBeeApiKey,
          url,
          country_code: 'us',
          premium_proxy: 'true',
          block_resources: 'true',
          wait: 1200
        },
        timeout: env.requestTimeoutMs
      });

      return response.data;
    } catch (error) {
      lastError = error;
      const status = error.response?.status;
      const shouldRetry = status === 429 || status >= 500 || !status;
      if (!shouldRetry || attempt === env.maxRetries) break;
      await sleep(300 * 2 ** attempt);
    }
  }

  throw new Error(`ScrapingBee request failed: ${lastError?.message || 'Unknown error'}`);
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
