import React from 'react';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import api from '../api/axiosInstance';
import { updateUser } from '../redux/slices/authSlice';
export default function Profile() {
  const [form, setForm] = useState({name:'',email:'',phone:'',address:''}); const [message,setMessage] = useState(''); const [error,setError] = useState(''); const dispatch = useDispatch();
  useEffect(() => { api.get('/users/profile').then(r => setForm({name:r.data.user.name,email:r.data.user.email,phone:r.data.user.phone || '',address:r.data.user.address || ''})).catch(e => setError(e.response?.data?.message || 'Unable to load profile')); }, []);
  const submit = async e => { e.preventDefault(); setMessage(''); setError(''); try { const {data} = await api.put('/users/profile',form); dispatch(updateUser({id:data.user._id,name:data.user.name,email:data.user.email,role:data.user.role})); setMessage('Profile updated successfully'); } catch(e) { setError(e.response?.data?.message || 'Update failed'); } };
  return <div className="container py-5"><div className="card p-4 mx-auto" style={{maxWidth:600}}><h1 className="h3 mb-4">My profile</h1>{message && <div className="alert alert-success">{message}</div>}{error && <div className="alert alert-danger">{error}</div>}<form onSubmit={submit}><label className="form-label">Name</label><input className="form-control mb-3" required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/><label className="form-label">Email</label><input className="form-control mb-3" disabled value={form.email}/><label className="form-label">Phone</label><input className="form-control mb-3" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/><label className="form-label">Address</label><textarea className="form-control mb-3" value={form.address} onChange={e=>setForm({...form,address:e.target.value})}/><button className="btn btn-dark">Save changes</button></form></div></div>;
}
