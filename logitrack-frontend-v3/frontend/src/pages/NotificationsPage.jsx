import React, { useEffect, useState, useCallback } from 'react';
import Layout from '../components/Layout';
import Toast from '../components/Toast';
import { getAllNotifs, sendNotification, markRead, markAllRead, deleteNotif } from '../api/api';

export default function NotificationsPage() {
  const [notifs,   setNotifs]   = useState([]);
  const [toast,    setToast]    = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form,     setForm]     = useState({ message: '', type: 'GENERAL', cargoId: '', recipient: '' });

  const load = useCallback(() => { getAllNotifs().then(r => setNotifs(r.data)).catch(() => {}); }, []);
  useEffect(() => { load(); }, [load]);

  const handleSend = async () => {
    if (!form.message || !form.recipient) { setToast('Message and recipient are required'); return; }
    await sendNotification({ message: form.message, type: form.type, cargoId: form.cargoId ? Number(form.cargoId) : null, recipient: form.recipient });
    setToast('Notification sent!');
    setForm({ message: '', type: 'GENERAL', cargoId: '', recipient: '' });
    setShowForm(false); load();
  };

  const handleMarkAll = async () => { await markAllRead(); setToast('All marked as read'); load(); };

  const unread = notifs.filter(n => !n.read).length;

  const typeColor = t => t === 'STATUS_UPDATE' ? 'var(--blue)' : t === 'ASSIGNMENT' ? 'var(--gold)' : 'var(--text-dim)';
  const typeIcon  = t => t === 'STATUS_UPDATE' ? '📊' : t === 'ASSIGNMENT' ? '🚛' : '💬';

  return (
    <Layout>
      <Toast message={toast} onClose={() => setToast('')} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
        <div>
          <div className="page-title">Notifications</div>
          <div style={{ color: 'var(--text-dim)', fontSize: 13, marginTop: 4 }}>
            System notifications and delivery alerts
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          {unread > 0 && <button className="btn btn-ghost" onClick={handleMarkAll}>✓ Mark All Read</button>}
          <button className="btn btn-gold" onClick={() => setShowForm(!showForm)}>
            {showForm ? '✕ Close' : '＋ Send Notification'}
          </button>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'flex', gap: 14, marginBottom: 24 }}>
        {[
          { label: 'Total',          value: notifs.length,                                   color: 'var(--text-dim)' },
          { label: 'Unread',         value: unread,                                          color: 'var(--red)' },
          { label: 'Read',           value: notifs.filter(n => n.read).length,               color: 'var(--green)' },
          { label: 'Status Updates', value: notifs.filter(n => n.type==='STATUS_UPDATE').length, color: 'var(--blue)' },
          { label: 'Assignments',    value: notifs.filter(n => n.type==='ASSIGNMENT').length, color: 'var(--gold)' },
        ].map(s => (
          <div key={s.label} className="card" style={{ flex: 1, textAlign: 'center', padding: 14 }}>
            <div style={{ fontSize: '1.6rem', fontFamily: 'Bebas Neue', letterSpacing: 2, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: 11, color: 'var(--text-dim)', marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Send form */}
      {showForm && (
        <div className="card" style={{ marginBottom: 24, borderTop: '3px solid var(--gold)' }}>
          <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 16, color: 'var(--gold)' }}>💬 sendNotification()</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 20px' }}>
            <div style={{ gridColumn: '1/-1' }}>
              <label className="label">Message *</label>
              <input className="field" placeholder="Notification message..." value={form.message} onChange={e => setForm({...form, message: e.target.value})} />
            </div>
            <div>
              <label className="label">Type</label>
              <select className="field" value={form.type} onChange={e => setForm({...form, type: e.target.value})}>
                <option value="GENERAL">GENERAL</option>
                <option value="STATUS_UPDATE">STATUS_UPDATE</option>
                <option value="ASSIGNMENT">ASSIGNMENT</option>
              </select>
            </div>
            <div>
              <label className="label">Cargo ID (optional)</label>
              <input className="field" placeholder="e.g. 3" value={form.cargoId} onChange={e => setForm({...form, cargoId: e.target.value})} />
            </div>
            <div style={{ gridColumn: '1/-1' }}>
              <label className="label">Recipient (email or name) *</label>
              <input className="field" placeholder="customer@email.com or ALL" value={form.recipient} onChange={e => setForm({...form, recipient: e.target.value})} />
            </div>
          </div>
          <div style={{ marginTop: 16, display: 'flex', gap: 10 }}>
            <button className="btn btn-gold" onClick={handleSend}>Send Notification</button>
            <button className="btn btn-ghost" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </div>
      )}

      {/* List */}
      <div className="card">
        {notifs.length === 0 ? (
          <div className="empty"><div className="empty-icon">🔔</div><div>No notifications yet.</div></div>
        ) : (
          notifs.slice().reverse().map(n => (
            <div key={n.id} style={{ display: 'flex', gap: 14, alignItems: 'flex-start', padding: '14px 0', borderBottom: '1px solid var(--border)', opacity: n.read ? 0.6 : 1 }}>
              <div style={{ width: 38, height: 38, borderRadius: '50%', flexShrink: 0, background: `${typeColor(n.type)}20`, border: `1px solid ${typeColor(n.type)}40`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>
                {typeIcon(n.type)}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  {!n.read && <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--red)', display: 'inline-block' }} />}
                  <span style={{ fontWeight: n.read ? 400 : 600, fontSize: 14 }}>{n.message}</span>
                </div>
                <div style={{ display: 'flex', gap: 12, fontSize: 11, color: 'var(--text-dim)' }}>
                  <span style={{ color: typeColor(n.type) }}>{n.type}</span>
                  {n.cargoId && <span>Cargo #{n.cargoId}</span>}
                  <span>→ {n.recipient}</span>
                  <span>🕐 {n.createdAt}</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                {!n.read && (
                  <button className="btn btn-green" style={{ padding: '4px 10px', fontSize: 11 }}
                    onClick={async () => { await markRead(n.id); load(); }}>✓ Read</button>
                )}
                <button className="btn btn-danger" style={{ padding: '4px 10px', fontSize: 11 }}
                  onClick={async () => { await deleteNotif(n.id); load(); }}>🗑️</button>
              </div>
            </div>
          ))
        )}
      </div>
    </Layout>
  );
}
