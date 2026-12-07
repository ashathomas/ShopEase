import React from 'react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import api from '../api/axiosInstance';
import { setCredentials } from '../redux/slices/authSlice';

export function Login() {
  const [form, setForm] = useState({ email: '', password: '' }); const [error, setError] = useState(''); const [busy, setBusy] = useState(false);
  const dispatch = useDispatch(); const navigate = useNavigate();
  const submit = async e => { e.preventDefault(); setError(''); setBusy(true); try { const { data } = await api.post('/auth/login', form); dispatch(setCredentials(data)); navigate('/'); } catch (err) { setError(err.response?.data?.message || 'Login failed'); } finally { setBusy(false); } };
  return <AuthLayout title="Login"><form onSubmit={submit}>{error && <div className="alert alert-danger">{error}</div>}<label className="form-label">Email</label><input required type="email" className="form-control mb-3" value={form.email} onChange={e => setForm({...form,email:e.target.value})}/><label className="form-label">Password</label><input required type="password" className="form-control mb-3" value={form.password} onChange={e => setForm({...form,password:e.target.value})}/><button disabled={busy} className="btn btn-dark w-100">{busy ? 'Please wait...' : 'Login'}</button><p className="mt-3 mb-0">New here? <Link to="/register">Create an account</Link></p></form></AuthLayout>;
}
export function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' }); const [error, setError] = useState(''); const [busy, setBusy] = useState(false);
  const dispatch = useDispatch(); const navigate = useNavigate();
  const submit = async e => { e.preventDefault(); setError(''); setBusy(true); try { const { data } = await api.post('/auth/register', form); dispatch(setCredentials(data)); navigate('/'); } catch (err) { setError(err.response?.data?.message || 'Registration failed'); } finally { setBusy(false); } };
  return <AuthLayout title="Create account"><form onSubmit={submit}>{error && <div className="alert alert-danger">{error}</div>}<label className="form-label">Name</label><input required className="form-control mb-3" value={form.name} onChange={e => setForm({...form,name:e.target.value})}/><label className="form-label">Email</label><input required type="email" className="form-control mb-3" value={form.email} onChange={e => setForm({...form,email:e.target.value})}/><label className="form-label">Password (minimum 6 characters)</label><input required minLength="6" type="password" className="form-control mb-3" value={form.password} onChange={e => setForm({...form,password:e.target.value})}/><button disabled={busy} className="btn btn-dark w-100">{busy ? 'Please wait...' : 'Register'}</button><p className="mt-3 mb-0">Already registered? <Link to="/login">Login</Link></p></form></AuthLayout>;
}
function AuthLayout({ title, children }) { return <div className="container py-5"><div className="card shadow-sm mx-auto p-4" style={{maxWidth:480}}><h1 className="h3 mb-4">{title}</h1>{children}</div></div>; }
