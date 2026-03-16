import React, { useEffect, useState, useCallback } from 'react';
import Layout from '../components/Layout';
import Toast from '../components/Toast';
import { getAllDrivers, addDriver, updateDriver, deleteDriver } from '../api/api';

const EMPTY = { name: '', email: '', phone: '', licenseNumber: '', vehicleType: 'Truck' };

export default function DriversPage() {
  const [drivers,  setDrivers]  = useState([]);
  const [form,     setForm]     = useState(EMPTY);
  const [editId,   setEditId]   = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [toast,    setToast]    = useState('');
  const [loading,  setLoading]  = useState(false);

  const load = useCallback(() => { getAllDrivers().then(r => setDrivers(r.data)).catch(() => {}); }, []);
  useEffect(() => { load(); }, [load]);

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.phone) { setToast('Name, email and phone are required'); return; }
    setLoading(true);
    try {
      if (editId) { await updateDriver(editId, form); setToast('Driver updated!'); }
      else        { await addDriver(form);            setToast('Driver added!'); }
      setForm(EMPTY); setEditId(null); setShowForm(false); load();
    } catch { setToast('Error saving driver'); }
    setLoading(false);
  };

  const handleEdit = (d) => {
    setForm({ name: d.name, email: d.email, phone: d.phone, licenseNumber: d.licenseNumber || '', vehicleType: d.vehicleType });
    setEditId(d.id); setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm(`Delete Driver #${id}?`)) return;
    await deleteDriver(id); setToast('Driver deleted'); load();
  };

  const vehicleIcon = v => v === 'Truck' ? '🚛' : v === 'Van' ? '🚐' : '🏍️';

  return (
    <Layout>
      <Toast message={toast} onClose={() => setToast('')} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
        <div>
          <div className="page-title">Driver Management</div>
          <div style={{ color: 'var(--text-dim)', fontSize: 13, marginTop: 4 }}>
            Add, update and manage delivery drivers
          </div>
        </div>
        <button className="btn btn-gold" onClick={() => { setShowForm(!showForm); setEditId(null); setForm(EMPTY); }}>
          {showForm ? '✕ Close' : '＋ Add Driver'}
        </button>
      </div>

      {showForm && (
        <div className="card" style={{ marginBottom: 28, borderTop: '3px solid var(--gold)' }}>
          <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 18, color: 'var(--gold)' }}>
            {editId ? `✏️ Edit Driver #${editId}` : '🚛 Add New Driver'}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 20px' }}>
            <div><label className="label">Full Name *</label><input className="field" placeholder="Full name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} /></div>
            <div><label className="label">Email *</label><input className="field" placeholder="email@example.com" value={form.email} onChange={e => setForm({...form, email: e.target.value})} /></div>
            <div><label className="label">Phone *</label><input className="field" placeholder="9876543210" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} /></div>
            <div><label className="label">License Number</label><input className="field" placeholder="AP1234567" value={form.licenseNumber} onChange={e => setForm({...form, licenseNumber: e.target.value})} /></div>
            <div>
              <label className="label">Vehicle Type</label>
              <select className="field" value={form.vehicleType} onChange={e => setForm({...form, vehicleType: e.target.value})}>
                <option>Truck</option><option>Van</option><option>Bike</option>
              </select>
            </div>
          </div>
          <div style={{ marginTop: 20, display: 'flex', gap: 10 }}>
            <button className="btn btn-gold" onClick={handleSubmit} disabled={loading}>{loading ? '...' : editId ? '💾 Save Changes' : '🚛 Add Driver'}</button>
            <button className="btn btn-ghost" onClick={() => { setShowForm(false); setEditId(null); setForm(EMPTY); }}>Cancel</button>
          </div>
        </div>
      )}

      {drivers.length === 0 ? (
        <div className="card"><div className="empty"><div className="empty-icon">🚛</div><div>No drivers yet. Add the first one!</div></div></div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          {drivers.map(d => (
            <div key={d.id} className="card" style={{ borderTop: '3px solid var(--gold)', position: 'relative' }}>
              <div style={{ position: 'absolute', top: 16, right: 16, fontSize: 36, opacity: 0.1 }}>{vehicleIcon(d.vehicleType)}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                <div style={{ width: 44, height: 44, background: 'var(--gold-dim)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, border: '2px solid var(--gold)' }}>
                  {vehicleIcon(d.vehicleType)}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 15 }}>{d.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-dim)', fontFamily: 'monospace' }}>ID #{d.id}</div>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 16 }}>
                {[['📧', d.email], ['📞', d.phone], ['🪪', d.licenseNumber || '—'], ['🚗', d.vehicleType]].map(([icon, val]) => (
                  <div key={icon} style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 13 }}>
                    <span>{icon}</span><span style={{ color: 'var(--text-dim)' }}>{val}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button className="btn btn-blue"   style={{ flex: 1, fontSize: 12, padding: '7px' }} onClick={() => handleEdit(d)}>✏️ Edit</button>
                <button className="btn btn-danger" style={{ flex: 1, fontSize: 12, padding: '7px' }} onClick={() => handleDelete(d.id)}>🗑️ Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </Layout>
  );
}
