import { pool } from './pool.js';

export async function upsertProduct(product) {
  const query = `
    INSERT INTO products (asin, title, image, product_url, rating, reviews_count, availability, shipping_info, last_checked)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, NOW())
    ON CONFLICT (asin)
    DO UPDATE SET
      title = EXCLUDED.title,
      image = EXCLUDED.image,
      product_url = EXCLUDED.product_url,
      rating = EXCLUDED.rating,
      reviews_count = EXCLUDED.reviews_count,
      availability = EXCLUDED.availability,
      shipping_info = EXCLUDED.shipping_info,
      last_checked = NOW()
    RETURNING asin;
  `;

  const values = [
    product.asin,
    product.title,
    product.image,
    product.productUrl,
    product.rating,
    product.reviewsCount,
    product.availability,
    product.shippingInfo
  ];

  const { rows } = await pool.query(query, values);
  return rows[0];
}

export async function getLatestPriceByAsin(asin) {
  const query = `
    SELECT price
    FROM price_history
    WHERE asin = $1
    ORDER BY captured_at DESC
    LIMIT 1;
  `;

  const { rows } = await pool.query(query, [asin]);
  return rows[0]?.price ?? null;
}

export async function insertPriceRecord({ asin, price }) {
  const query = `
    INSERT INTO price_history (asin, price)
    VALUES ($1, $2)
    RETURNING id, asin, price, captured_at;
  `;

  const { rows } = await pool.query(query, [asin, price]);
  return rows[0];
}

export async function getPriceHistoryByAsin(asin, limit = 50) {
  const query = `
    SELECT id, asin, price, captured_at
    FROM price_history
    WHERE asin = $1
    ORDER BY captured_at DESC
    LIMIT $2;
  `;

  const { rows } = await pool.query(query, [asin, limit]);
  return rows;
}
