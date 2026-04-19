-- PostgreSQL schema (compatible with Supabase)
CREATE TABLE IF NOT EXISTS products (
  asin VARCHAR(10) PRIMARY KEY,
  title TEXT NOT NULL,
  image TEXT,
  product_url TEXT NOT NULL,
  rating NUMERIC(3, 2),
  reviews_count INTEGER,
  availability TEXT,
  shipping_info TEXT,
  last_checked TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS price_history (
  id BIGSERIAL PRIMARY KEY,
  asin VARCHAR(10) NOT NULL REFERENCES products(asin),
  price NUMERIC(12, 2) NOT NULL CHECK (price >= 0),
  captured_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_price_history_asin_timestamp
  ON price_history (asin, captured_at DESC);
