import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { Link } from 'react-router-dom';
import CustomerForm from '../shared/CustomerForm';
import { useAuth } from '../contexts/AuthContext';

export default function Dashboard() {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const { user } = useAuth();

  const fetchCustomers = async () => {
    try {
      const res = await api.get(`/customers?page=${page}&limit=8&search=${encodeURIComponent(search)}`);
      setCustomers(res.items);
      setTotalPages(res.pages || 1);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchCustomers(); }, [page, search]);

  const handleAdd = (newCustomer) => {
    // optimistically prepend
    setCustomers(prev => [newCustomer, ...prev]);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete customer?')) return;
    try {
      await api.delete(`/customers/${id}`);
      setCustomers(prev => prev.filter(c => c._id !== id));
    } catch (err) { console.error(err); alert('Delete failed'); }
  };

  return (
    <div>
      <h2>Customers</h2>
      <div style={{ marginBottom: 10 }}>
        <input placeholder="Search name or email" value={search} onChange={e=>setSearch(e.target.value)} />
      </div>

      <CustomerForm onAdded={handleAdd} />

      <div style={{ marginTop: 12 }}>
        {customers.map(c => (
          <div key={c._id} style={{ padding: 8, border: '1px solid #eee', marginBottom: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <div>
                <Link to={`/customer/${c._id}`}><strong>{c.name}</strong></Link>
                <div>{c.email} · {c.phone || '—'}</div>
              </div>
              <div>
                <button onClick={() => handleDelete(c._id)}>Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 12 }}>
        <button onClick={() => setPage(p => Math.max(1, p-1))} disabled={page===1}>Prev</button>
        <span style={{ margin: '0 8px' }}>Page {page} / {totalPages}</span>
        <button onClick={() => setPage(p => Math.min(totalPages, p+1))} disabled={page===totalPages}>Next</button>
      </div>
    </div>
  );
}
