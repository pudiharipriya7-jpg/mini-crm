import React, { useState } from 'react';
import api from '../services/api';

export default function CustomerForm({ onAdded }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post('/customers', { name, email, phone, company });
      setName(''); setEmail(''); setPhone(''); setCompany('');
      onAdded && onAdded(res);
    } catch (err) {
      alert(err.message || 'Failed to add');
    } finally { setLoading(false); }
  };

  return (
    <form onSubmit={submit} style={{ marginBottom: 10 }}>
      <input placeholder="Name" required value={name} onChange={e=>setName(e.target.value)} />
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input placeholder="Phone" value={phone} onChange={e=>setPhone(e.target.value)} />
      <input placeholder="Company" value={company} onChange={e=>setCompany(e.target.value)} />
      <button type="submit" disabled={loading}>{loading ? 'Adding...' : 'Add Customer'}</button>
    </form>
  );
}
