import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../redux/slices/authSlice';

export default function Navbar() {
  const dispatch = useDispatch(); const navigate = useNavigate();
  const { user } = useSelector(state => state.auth);
  const count = useSelector(state => state.cart.items.reduce((sum, item) => sum + item.quantity, 0));
  const signOut = () => { dispatch(logout()); navigate('/'); };
  return <nav className="navbar navbar-expand-lg navbar-dark bg-dark"><div className="container">
    <Link className="navbar-brand fw-bold" to="/">ShopEase</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav"><span className="navbar-toggler-icon"/></button>
    <div className="collapse navbar-collapse" id="nav"><div className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
      <NavLink className="nav-link" to="/">Home</NavLink><NavLink className="nav-link" to="/contact">Contact</NavLink>
      <NavLink className="nav-link" to="/cart">Cart ({count})</NavLink>
      {user ? <><NavLink className="nav-link" to="/orders">Orders</NavLink><NavLink className="nav-link" to="/profile">Hi, {user.name}</NavLink>{user.role === 'admin' && <NavLink className="nav-link" to="/admin/products">Manage</NavLink>}<button className="btn btn-outline-light btn-sm" onClick={signOut}>Logout</button></> : <><NavLink className="nav-link" to="/login">Login</NavLink><NavLink className="btn btn-warning btn-sm" to="/register">Register</NavLink></>}
    </div></div></div></nav>;
}
