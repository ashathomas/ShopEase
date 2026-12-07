import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/slices/cartSlice';
export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  return <div className="card h-100 shadow-sm product-card">
    <Link to={`/products/${product._id}`}><img src={product.image} className="card-img-top product-image" alt={product.name} onError={e => { e.currentTarget.src = 'https://placehold.co/600x400?text=Product'; }}/></Link>
    <div className="card-body d-flex flex-column"><span className="text-muted small">{product.category}</span><h5 className="card-title mt-1">{product.name}</h5><p className="fw-bold fs-5">₹{Number(product.price).toFixed(2)}</p><p className="small text-muted">{product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}</p><div className="mt-auto d-flex gap-2"><Link className="btn btn-outline-dark flex-fill" to={`/products/${product._id}`}>Details</Link><button className="btn btn-warning flex-fill" disabled={product.stock < 1} onClick={() => dispatch(addToCart(product))}>Add to cart</button></div></div>
  </div>;
}
