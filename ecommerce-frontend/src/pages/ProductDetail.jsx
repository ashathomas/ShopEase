
import React from 'react';
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import api from '../api/axiosInstance';
import { addToCart } from '../redux/slices/cartSlice';
export default function ProductDetail() {
  const { id } = useParams(); const dispatch = useDispatch(); const [product, setProduct] = useState(null); const [error, setError] = useState('');
  useEffect(() => { api.get(`/products/${id}`).then(r => setProduct(r.data.product)).catch(e => setError(e.response?.data?.message || 'Unable to load product')); }, [id]);
  if (error) return <div className="container py-5 alert alert-danger">{error}</div>;
  if (!product) return <div className="container py-5">Loading product...</div>;
  return <div className="container py-5"><Link to="/" className="text-decoration-none">← Back to products</Link><div className="row g-5 mt-2"><div className="col-md-6"><img className="img-fluid rounded shadow-sm" src={product.image} alt={product.name}/></div><div className="col-md-6"><span className="text-muted">{product.category}</span><h1 className="mt-2">{product.name}</h1><h3 className="my-3">₹{Number(product.price).toFixed(2)}</h3><p>{product.description}</p><p>Available stock: {product.stock}</p><button disabled={!product.stock} className="btn btn-warning btn-lg" onClick={() => dispatch(addToCart(product))}>Add to cart</button></div></div></div>;
}
