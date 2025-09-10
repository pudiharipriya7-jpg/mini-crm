import React, { useState } from 'react';
import api from '../services/api';

export default function LeadForm({ customerId, onAdded }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('New');
  const [value, setValue] = useState(0);

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post(`/customers/${customerId}/leads`, { title, description, status, value });
      setTitle(''); setDescription(''); setStatus('New'); setValue(0);
      onAdded && onAdded(res);
    } catch (err) { alert(err.message || 'Failed'); }
  };

  return (
    <form onSubmit={submit}>
      <input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} required />
      <input placeholder="Description" value={description} onChange={e=>setDescription(e.target.value)} />
      <input placeholder="Value" type="number" value={value} onChange={e=>setValue(e.target.value)} />
      <select value={status} onChange={e=>setStatus(e.target.value)}>
        <option>New</option><option>Contacted</option><option>Converted</option><option>Lost</option>
      </select>
      <button type="submit">Add Lead</button>
    </form>
  );
}
