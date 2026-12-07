import React from 'react';
import { useEffect, useState } from 'react';
import api from '../api/axiosInstance';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const [products, setProducts] = useState([]); const [search, setSearch] = useState('');
  const [category, setCategory] = useState(''); const [sort, setSort] = useState('newest');
  const [loading, setLoading] = useState(true); const [error, setError] = useState('');
  useEffect(() => {
    let active = true; setLoading(true); setError('');
    api.get('/products', { params: { search, category, sort } }).then(({ data }) => { if (active) setProducts(data.products); })
      .catch(err => { if (active) setError(err.response?.data?.message || 'Could not load products. Check the backend server.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [search, category, sort]);
  const categories = [...new Set(products.map(p => p.category))];
  return <main className="container py-4"><section className="hero rounded-4 p-4 p-md-5 mb-4 text-white"><h1 className="display-5 fw-bold">Find your next favourite</h1><p className="lead mb-0">Everyday essentials, delivered with ease.</p></section>
    <div className="row g-2 mb-4"><div className="col-md-6"><input className="form-control" placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)}/></div><div className="col-md-3"><select className="form-select" value={category} onChange={e => setCategory(e.target.value)}><option value="">All categories</option>{categories.map(c => <option key={c}>{c}</option>)}</select></div><div className="col-md-3"><select className="form-select" value={sort} onChange={e => setSort(e.target.value)}><option value="newest">Newest first</option><option value="oldest">Oldest first</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option></select></div></div>
    <div className="d-flex justify-content-between align-items-center mb-3"><h2 className="h4 mb-0">Products</h2><span className="text-muted small">{products.length} found</span></div>
    {loading ? <p>Loading products...</p> : error ? <div className="alert alert-danger">{error}</div> : products.length === 0 ? <p>No products found.</p> : <div className="row g-4">{products.map(p => <div className="col-sm-6 col-lg-4 col-xl-3" key={p._id}><ProductCard product={p}/></div>)}</div>}
  </main>;
}
