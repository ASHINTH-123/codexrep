import {
  getLatestPriceByAsin,
  insertPriceRecord,
  upsertProduct,
  getPriceHistoryByAsin
} from '../db/productRepository.js';

export async function persistProductSnapshot(product) {
  await upsertProduct(product);

  const latestPrice = await getLatestPriceByAsin(product.asin);
  let inserted = false;
  let priceRecord = null;

  if (latestPrice === null || Number(latestPrice) !== Number(product.price)) {
    priceRecord = await insertPriceRecord({ asin: product.asin, price: product.price });
    inserted = true;
  }

  return {
    asin: product.asin,
    latestKnownPrice: latestPrice,
    currentPrice: product.price,
    insertedNewHistoryRecord: inserted,
    insertedRecord: priceRecord
  };
}

export async function getHistory(asin, limit = 50) {
  return getPriceHistoryByAsin(asin, limit);
}
