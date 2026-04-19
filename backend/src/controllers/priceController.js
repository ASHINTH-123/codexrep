import { fetchPage } from '../services/scrapingBeeClient.js';
import { persistProductSnapshot, getHistory } from '../services/priceTrackerService.js';
import {
  extractAsinFromUrl,
  parseAmazonProduct,
  parseAmazonSearch
} from '../utils/amazonParsers.js';

export async function searchProducts(req, res, next) {
  try {
    const { query } = req.body;

    if (!query || typeof query !== 'string') {
      return res.status(400).json({ message: 'query is required' });
    }

    const searchUrl = `https://www.amazon.com/s?k=${encodeURIComponent(query.trim())}`;
    const { html, fromCache } = await fetchPage(searchUrl);
    const parsed = parseAmazonSearch(html);

    const persisted = [];
    for (const product of parsed) {
      const result = await persistProductSnapshot(product);
      persisted.push({ ...product, ...result });
    }

    return res.json({
      query,
      source: 'scrapingbee',
      fromCache,
      totalParsed: parsed.length,
      products: persisted
    });
  } catch (error) {
    return next(error);
  }
}

export async function fetchSingleProduct(req, res, next) {
  try {
    const { asin, productUrl } = req.body;

    if (!asin && !productUrl) {
      return res.status(400).json({ message: 'asin or productUrl is required' });
    }

    const normalizedAsin = asin?.toUpperCase() || extractAsinFromUrl(productUrl);
    const url = productUrl || `https://www.amazon.com/dp/${normalizedAsin}`;

    if (!normalizedAsin && !productUrl) {
      return res.status(400).json({ message: 'Unable to derive ASIN from input' });
    }

    const { html, fromCache } = await fetchPage(url);
    const parsed = parseAmazonProduct(html, normalizedAsin);

    if (!parsed) {
      return res.status(422).json({ message: 'Failed to parse product details from Amazon page' });
    }

    const persisted = await persistProductSnapshot(parsed);

    return res.json({
      source: 'scrapingbee',
      fromCache,
      product: {
        ...parsed,
        ...persisted,
        history: await getHistory(parsed.asin, 20)
      }
    });
  } catch (error) {
    return next(error);
  }
}
