import React from 'react';
import { useEffect, useState } from 'react';
import api from '../api/axiosInstance';
export default function Orders() {
  const [orders, setOrders] = useState([]); const [error, setError] = useState('');
  useEffect(() => { api.get('/orders/my').then(r => setOrders(r.data.orders)).catch(e => setError(e.response?.data?.message || 'Unable to load orders')); }, []);
  return <div className="container py-5"><h1 className="h2 mb-4">My orders</h1>{error && <div className="alert alert-danger">{error}</div>}{orders.length === 0 && !error ? <p>No orders yet.</p> : orders.map(order => <div className="card p-3 mb-3" key={order._id}><div className="d-flex justify-content-between flex-wrap"><strong>Order #{order._id.slice(-8)}</strong><span className="badge text-bg-info">{order.status}</span></div><p className="text-muted small">{new Date(order.createdAt).toLocaleString()}</p>{order.items.map((item,i) => <div key={i}>{item.name} × {item.quantity} — ₹{item.price * item.quantity}</div>)}<hr/><strong>Total: ₹{order.totalAmount.toFixed(2)}</strong><small>Shipping: {order.shippingAddress}</small></div>)}</div>;
}
