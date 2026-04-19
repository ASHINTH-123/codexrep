import { useState } from 'react';
import { fetchProduct, searchProducts } from './api/client';

export default function App() {
  const [query, setQuery] = useState('');
  const [asin, setAsin] = useState('');
  const [productUrl, setProductUrl] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function onSearch(e) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const { data } = await searchProducts(query);
      setResult(data);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  }

  async function onProduct(e) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const { data } = await fetchProduct({ asin, productUrl });
      setResult(data);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="container">
      <h1>Amazon Price Tracker</h1>

      <section className="panel">
        <h2>Search Products</h2>
        <form onSubmit={onSearch}>
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="e.g. samsung monitor" required />
          <button type="submit" disabled={loading}>Search</button>
        </form>
      </section>

      <section className="panel">
        <h2>Track Single Product</h2>
        <form onSubmit={onProduct}>
          <input value={asin} onChange={(e) => setAsin(e.target.value)} placeholder="ASIN (optional)" />
          <input value={productUrl} onChange={(e) => setProductUrl(e.target.value)} placeholder="Amazon product URL (optional)" />
          <button type="submit" disabled={loading}>Track Product</button>
        </form>
      </section>

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      {result && <pre>{JSON.stringify(result, null, 2)}</pre>}
    </main>
  );
}
