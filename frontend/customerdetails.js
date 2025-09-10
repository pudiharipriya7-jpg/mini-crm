import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';
import LeadForm from '../shared/LeadForm';

export default function CustomerDetail() {
  const { id } = useParams();
  const [customer, setCustomer] = useState(null);
  const [leads, setLeads] = useState([]);
  const [filterStatus, setFilterStatus] = useState('');

  const fetch = async () => {
    try {
      const res = await api.get(`/customers/${id}`);
      setCustomer(res.customer);
      setLeads(res.leads);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { fetch(); }, [id]);

  const addLead = (lead) => setLeads(prev => [lead, ...prev]);

  const deleteLead = async (leadId) => {
    if (!window.confirm('Delete lead?')) return;
    try {
      await api.delete(`/customers/${id}/leads/${leadId}`);
      setLeads(prev => prev.filter(l => l._id !== leadId));
    } catch (err) { console.error(err); alert('Failed'); }
  };

  const filtered = filterStatus ? leads.filter(l => l.status === filterStatus) : leads;

  if (!customer) return <div>Loading...</div>;

  return (
    <div>
      <h2>{customer.name}</h2>
      <div>{customer.email} · {customer.phone}</div>
      <div style={{ marginTop: 12 }}>
        <h3>Add Lead</h3>
        <LeadForm customerId={id} onAdded={addLead} />
      </div>

      <div style={{ marginTop: 12 }}>
        <label>Filter by status: </label>
        <select value={filterStatus} onChange={e=>setFilterStatus(e.target.value)}>
          <option value="">All</option><option>New</option><option>Contacted</option><option>Converted</option><option>Lost</option>
        </select>
      </div>

      <div style={{ marginTop: 12 }}>
        <h3>Leads</h3>
        {filtered.map(l => (
          <div key={l._id} style={{ padding: 8, border: '1px solid #eee', marginBottom: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <div>
                <strong>{l.title}</strong> <small>({l.status})</small>
                <div>{l.description}</div>
                <div>Value: {l.value}</div>
              </div>
              <div>
                <button onClick={() => deleteLead(l._id)}>Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
