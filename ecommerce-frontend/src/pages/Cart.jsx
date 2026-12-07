import React from 'react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { changeQuantity, removeFromCart, clearCart } from '../redux/slices/cartSlice';
import api from '../api/axiosInstance';
export default function Cart() {
  const items = useSelector(s => s.cart.items); const user = useSelector(s => s.auth.user); const dispatch = useDispatch(); const navigate = useNavigate();
  const [address, setAddress] = useState(''); const [error, setError] = useState(''); const [busy, setBusy] = useState(false);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const placeOrder = async () => { if (!user) return navigate('/login'); if (!address.trim()) return setError('Enter your shipping address'); setBusy(true); setError(''); try { await api.post('/orders', { shippingAddress: address, items: items.map(i => ({ productId: i._id, quantity: i.quantity })) }); dispatch(clearCart()); navigate('/orders'); } catch (e) { setError(e.response?.data?.message || 'Could not place order'); } finally { setBusy(false); } };
  if (!items.length) return <div className="container py-5 text-center"><h2>Your cart is empty</h2><Link className="btn btn-warning mt-3" to="/">Continue shopping</Link></div>;
  return <div className="container py-5"><h1 className="h2 mb-4">Shopping cart</h1>{error && <div className="alert alert-danger">{error}</div>}<div className="row g-4"><div className="col-lg-8">{items.map(item => <div className="card mb-3 p-3" key={item._id}><div className="row align-items-center g-3"><div className="col-3 col-md-2"><img className="img-fluid rounded" src={item.image} alt={item.name}/></div><div className="col-9 col-md-4"><strong>{item.name}</strong><div>₹{item.price}</div></div><div className="col-6 col-md-3"><input aria-label="Quantity" type="number" min="1" max={item.stock} className="form-control" value={item.quantity} onChange={e => dispatch(changeQuantity({id:item._id,quantity:Math.min(item.stock || 1, Number(e.target.value))}))}/></div><div className="col-6 col-md-3 text-end"><button className="btn btn-outline-danger btn-sm" onClick={() => dispatch(removeFromCart(item._id))}>Remove</button></div></div></div>)}</div><div className="col-lg-4"><div className="card p-4"><h4>Order summary</h4><h3 className="my-3">Total: ₹{total.toFixed(2)}</h3><label className="form-label">Shipping address</label><textarea className="form-control mb-3" rows="3" value={address} onChange={e => setAddress(e.target.value)} placeholder="House, street, city, PIN code"/><button className="btn btn-warning w-100" disabled={busy} onClick={placeOrder}>{busy ? 'Placing order...' : 'Place order'}</button></div></div></div></div>;
}
