
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import { Login, Register } from './pages/AuthPages';
import Cart from './pages/Cart';
import Orders from './pages/Orders';
import Profile from './pages/Profile';
import Contact from './pages/Contact';
import AdminProducts from './pages/AdminProducts';

export default function App() {
  return <BrowserRouter><Navbar/><Routes>
    <Route path="/" element={<Home/>}/><Route path="/products/:id" element={<ProductDetail/>}/><Route path="/login" element={<Login/>}/><Route path="/register" element={<Register/>}/><Route path="/cart" element={<Cart/>}/><Route path="/contact" element={<Contact/>}/>
    <Route element={<ProtectedRoute/>}><Route path="/orders" element={<Orders/>}/><Route path="/profile" element={<Profile/>}/></Route>
    <Route element={<ProtectedRoute admin/>}><Route path="/admin/products" element={<AdminProducts/>}/></Route>
    <Route path="*" element={<div className="container py-5"><h1>404 - Page not found</h1></div>}/>
  </Routes><Footer/></BrowserRouter>;
}
