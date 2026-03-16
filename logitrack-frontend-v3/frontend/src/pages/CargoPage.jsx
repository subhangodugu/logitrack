import React, { useEffect, useState, useCallback } from 'react';
import Layout from '../components/Layout';
import Toast from '../components/Toast';
import { getAllCargo, getAllDrivers, createCargo, updateCargo, deleteCargo, assignToDriver } from '../api/api';

const EMPTY = { content: '', size: 'Medium', destination: '', customerName: '', customerEmail: '', status: 'PENDING' };

export default function CargoPage() {
  const [cargoList,   setCargoList]   = useState([]);
  const [drivers,     setDrivers]     = useState([]);
  const [form,        setForm]        = useState(EMPTY);
  const [editId,      setEditId]      = useState(null);
  const [showForm,    setShowForm]    = useState(false);
  const [assignModal, setAssignModal] = useState(null);
  const [selectedDrv, setSelectedDrv] = useState('');
  const [toast,       setToast]       = useState('');
  const [loading,     setLoading]     = useState(false);

  const load = useCallback(() => {
    getAllCargo().then(r => setCargoList(r.data)).catch(() => {});
    getAllDrivers().then(r => setDrivers(r.data)).catch(() => {});
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleSubmit = async () => {
    if (!form.content || !form.destination || !form.customerEmail) {
      setToast('Content, destination and customer email are required'); return;
    }
    setLoading(true);
    try {
      if (editId) { await updateCargo(editId, form); setToast('Cargo updated!'); }
      else        { await createCargo(form);          setToast('Cargo created!'); }
      setForm(EMPTY); setEditId(null); setShowForm(false); load();
    } catch { setToast('Error saving cargo'); }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm(`Delete Cargo #${id}?`)) return;
    await deleteCargo(id); setToast(`Cargo #${id} deleted`); load();
  };

  const handleEdit = (c) => {
    setForm({ content: c.content, size: c.size, destination: c.destination, status: c.status, customerName: c.customerName || '', customerEmail: c.customerEmail || '' });
    setEditId(c.id); setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAssign = async () => {
    if (!selectedDrv) { setToast('Select a driver first'); return; }
    await assignToDriver(assignModal.id, selectedDrv);
    setToast(`Cargo #${assignModal.id} assigned to driver!`);
    setAssignModal(null); setSelectedDrv(''); load();
  };

  const statusBadge = (s) => {
    if (s === 'IN_TRANSIT') return <span className="badge badge-transit">In Transit</span>;
    if (s === 'DELIVERED')  return <span className="badge badge-delivered">Delivered</span>;
    return <span className="badge badge-pending">Pending</span>;
  };

  return (
    <Layout>
      <Toast message={toast} onClose={() => setToast('')} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
        <div>
          <div className="page-title">Cargo Management</div>
          <div style={{ color: 'var(--text-dim)', fontSize: 13, marginTop: 4 }}>
            Create, update, delete and assign cargo to drivers
          </div>
        </div>
        <button className="btn btn-gold" onClick={() => { setShowForm(!showForm); setEditId(null); setForm(EMPTY); }}>
          {showForm ? '✕ Close' : '＋ New Cargo'}
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="card" style={{ marginBottom: 28, borderTop: '3px solid var(--gold)' }}>
          <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 18, color: 'var(--gold)' }}>
            {editId ? `✏️ Edit Cargo #${editId}` : '📦 Create New Cargo'}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 20px' }}>
            <div>
              <label className="label">Content *</label>
              <input className="field" placeholder="e.g. Electronics, Clothing" value={form.content} onChange={e => setForm({...form, content: e.target.value})} />
            </div>
            <div>
              <label className="label">Size</label>
              <select className="field" value={form.size} onChange={e => setForm({...form, size: e.target.value})}>
                <option>Small</option><option>Medium</option><option>Large</option>
              </select>
            </div>
            <div>
              <label className="label">Destination *</label>
              <input className="field" placeholder="e.g. Hyderabad" value={form.destination} onChange={e => setForm({...form, destination: e.target.value})} />
            </div>
            <div>
              <label className="label">Customer Name</label>
              <input className="field" placeholder="e.g. Ravi Kumar" value={form.customerName} onChange={e => setForm({...form, customerName: e.target.value})} />
            </div>
            <div style={{ gridColumn: '1/-1' }}>
              <label className="label">Customer Email *</label>
              <input className="field" placeholder="customer@email.com" value={form.customerEmail} onChange={e => setForm({...form, customerEmail: e.target.value})} />
            </div>
            {editId && (
              <div>
                <label className="label">Status</label>
                <select className="field" value={form.status} onChange={e => setForm({...form, status: e.target.value})}>
                  <option value="PENDING">PENDING</option>
                  <option value="IN_TRANSIT">IN_TRANSIT</option>
                  <option value="DELIVERED">DELIVERED</option>
                </select>
              </div>
            )}
          </div>
          <div style={{ marginTop: 20, display: 'flex', gap: 10 }}>
            <button className="btn btn-gold" onClick={handleSubmit} disabled={loading}>
              {loading ? '...' : editId ? '💾 Save Changes' : '📦 Create Cargo'}
            </button>
            <button className="btn btn-ghost" onClick={() => { setShowForm(false); setEditId(null); setForm(EMPTY); }}>Cancel</button>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="card">
        <div style={{ marginBottom: 14, fontSize: 13, color: 'var(--text-dim)' }}>{cargoList.length} total records</div>
        {cargoList.length === 0 ? (
          <div className="empty"><div className="empty-icon">📦</div><div>No cargo yet. Create your first one!</div></div>
        ) : (
          <table className="data-table">
            <thead>
              <tr><th>ID</th><th>Content</th><th>Size</th><th>Destination</th><th>Customer</th><th>Status</th><th>Driver</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {cargoList.map(c => (
                <tr key={c.id}>
                  <td style={{ color: 'var(--text-dim)', fontFamily: 'monospace' }}>#{c.id}</td>
                  <td style={{ fontWeight: 500 }}>{c.content}</td>
                  <td><span style={{ fontSize: 12, color: 'var(--text-dim)' }}>{c.size}</span></td>
                  <td>📍 {c.destination}</td>
                  <td>
                    <div style={{ fontSize: 13 }}>{c.customerName || '—'}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-dim)' }}>{c.customerEmail}</div>
                  </td>
                  <td>{statusBadge(c.status)}</td>
                  <td>
                    {c.driverId
                      ? <span style={{ fontSize: 12, color: 'var(--green)' }}>Driver #{c.driverId}</span>
                      : <span style={{ fontSize: 12, color: 'var(--text-dim)' }}>Unassigned</span>}
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      <button className="btn btn-blue"   style={{ padding: '5px 10px', fontSize: 12 }} onClick={() => handleEdit(c)}>✏️ Edit</button>
                      <button className="btn btn-green"  style={{ padding: '5px 10px', fontSize: 12 }} onClick={() => { setAssignModal(c); setSelectedDrv(''); }}>🚛 Assign</button>
                      <button className="btn btn-danger" style={{ padding: '5px 10px', fontSize: 12 }} onClick={() => handleDelete(c.id)}>🗑️</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Assign Modal */}
      {assignModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200 }}>
          <div className="card" style={{ width: 420, borderTop: '3px solid var(--gold)' }}>
            <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 4, color: 'var(--gold)' }}>🚛 Assign Driver</div>
            <div style={{ fontSize: 13, color: 'var(--text-dim)', marginBottom: 18 }}>
              Cargo #{assignModal.id} — {assignModal.content} → {assignModal.destination}
            </div>
            <label className="label">Select Driver</label>
            <select className="field" value={selectedDrv} onChange={e => setSelectedDrv(e.target.value)}>
              <option value="">— Choose a driver —</option>
              {drivers.map(d => <option key={d.id} value={d.id}>#{d.id} — {d.name} ({d.vehicleType})</option>)}
            </select>
            <div style={{ display: 'flex', gap: 10, marginTop: 18 }}>
              <button className="btn btn-gold" onClick={handleAssign}>Assign Now</button>
              <button className="btn btn-ghost" onClick={() => setAssignModal(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}
