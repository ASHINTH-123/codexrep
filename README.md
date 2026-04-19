# Amazon Price Tracker (ScrapingBee + React + Express)

Production-ready starter for an Amazon price tracking system with **history-preserving writes**.

## Why Supabase (PostgreSQL) is the best default

Given your use case (price history + analytics later), **Supabase/PostgreSQL** is the best choice:

- Strong relational model for `products` ↔ `price_history`
- Easy time-series queries for charts/analytics
- Managed backups and SQL access
- Works locally and scales without changing data model

MongoDB can also work, but SQL is better for historical analytics and joins.

---

## Project Structure

```txt
.
├── backend
│   ├── sql/schema.sql
│   ├── src
│   │   ├── app.js
│   │   ├── server.js
│   │   ├── config/env.js
│   │   ├── controllers/priceController.js
│   │   ├── db/pool.js
│   │   ├── db/productRepository.js
│   │   ├── middleware/errorHandler.js
│   │   ├── routes/priceRoutes.js
│   │   ├── services/priceTrackerService.js
│   │   ├── services/scrapingBeeClient.js
│   │   └── utils/amazonParsers.js
│   └── .env.example
├── frontend
│   ├── src
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── styles.css
│   │   └── api/client.js
│   ├── index.html
│   ├── vite.config.js
│   └── .env.example
└── README.md
```

---

## Core Price Logic (Implemented Exactly)

When new data arrives:

1. Upsert product metadata in `products`
2. Read last price from `price_history`
3. If same price → **ignore insert**
4. If different price → **insert new row** in `price_history`
5. Never delete old rows

This keeps full historical data and prevents duplicates.

---

## Backend API

### 1) POST `/api/search`
Search Amazon via query and process multiple products.

#### Request body
```json
{
  "query": "wireless mouse"
}
```

#### Example response
```json
{
  "query": "wireless mouse",
  "source": "scrapingbee",
  "fromCache": false,
  "totalParsed": 2,
  "products": [
    {
      "asin": "B08XYZ1234",
      "title": "Wireless Mouse",
      "image": "https://...jpg",
      "productUrl": "https://www.amazon.com/dp/B08XYZ1234",
      "price": 19.99,
      "rating": 4.5,
      "reviewsCount": 3210,
      "availability": null,
      "shippingInfo": null,
      "latestKnownPrice": 18.99,
      "currentPrice": 19.99,
      "insertedNewHistoryRecord": true,
      "insertedRecord": {
        "id": 101,
        "asin": "B08XYZ1234",
        "price": "19.99",
        "captured_at": "2026-04-19T09:00:00.000Z"
      }
    }
  ]
}
```

### 2) POST `/api/product`
Fetch single product by `asin` or `productUrl`.

#### Request body
```json
{
  "asin": "B08XYZ1234"
}
```

or

```json
{
  "productUrl": "https://www.amazon.com/dp/B08XYZ1234"
}
```

#### Example response
```json
{
  "source": "scrapingbee",
  "fromCache": false,
  "product": {
    "asin": "B08XYZ1234",
    "title": "Wireless Mouse",
    "price": 19.99,
    "latestKnownPrice": 19.99,
    "currentPrice": 19.99,
    "insertedNewHistoryRecord": false,
    "history": [
      {
        "id": 101,
        "asin": "B08XYZ1234",
        "price": "19.99",
        "captured_at": "2026-04-19T09:00:00.000Z"
      }
    ]
  }
}
```

---

## SQL Schema

Use `backend/sql/schema.sql` in Supabase SQL editor or local Postgres.

Tables:

- `products(asin PK, title, image, product_url, rating, reviews_count, availability, shipping_info, last_checked, created_at)`
- `price_history(id PK, asin FK, price, captured_at)`

Indexed by `(asin, captured_at DESC)` for fast latest-price lookup.

---

## Setup Instructions

## 1) Backend

```bash
cd backend
npm install
cp .env.example .env
# fill SCRAPINGBEE_API_KEY and DATABASE_URL
npm run dev
```

## 2) Database

Run:

```bash
psql "$DATABASE_URL" -f sql/schema.sql
```

(or paste SQL into Supabase SQL editor).

## 3) Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

---

## Scalability / Production Notes

- In-memory cache for repeated requests (`node-cache`) to reduce ScrapingBee calls
- Retry logic with exponential backoff for 429/5xx
- Express rate limiter to protect your API
- Easy path to queue/cron workers for scheduled re-checks
- Data model is analytics-friendly for charting and anomaly detection

---

## Deliverable ZIP

From project root:

```bash
zip -r amazon-price-tracker.zip backend frontend README.md
```

This command is also run during this delivery.
