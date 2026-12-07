import React from 'react';
import { useState } from 'react';
import api from '../api/axiosInstance';
export default function Contact() {
  const [form,setForm] = useState({name:'',email:'',message:''}); const [message,setMessage] = useState(''); const [error,setError] = useState(''); const [busy,setBusy] = useState(false);
  const submit = async e => { e.preventDefault(); setBusy(true); setMessage(''); setError(''); try { const {data} = await api.post('/contact',form); setMessage(data.message); setForm({name:'',email:'',message:''}); } catch(e) { setError(e.response?.data?.message || 'Message could not be sent'); } finally { setBusy(false); } };
  return <div className="container py-5"><div className="card p-4 mx-auto" style={{maxWidth:650}}><h1 className="h3 mb-4">Contact us</h1>{message && <div className="alert alert-success">{message}</div>}{error && <div className="alert alert-danger">{error}</div>}<form onSubmit={submit}><label className="form-label">Name</label><input required className="form-control mb-3" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/><label className="form-label">Email</label><input required type="email" className="form-control mb-3" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/><label className="form-label">Message</label><textarea required minLength="10" rows="5" className="form-control mb-3" value={form.message} onChange={e=>setForm({...form,message:e.target.value})}/><button disabled={busy} className="btn btn-dark">{busy?'Sending...':'Send message'}</button></form></div></div>;
}
