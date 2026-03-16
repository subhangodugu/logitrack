import React, { useEffect, useState, useCallback } from 'react';
import Layout from '../components/Layout';
import Toast from '../components/Toast';
import { getAllCargo, updateCargo, getAllNotifs, markRead } from '../api/api';
import { getUser } from '../auth';

export default function DriverDashboard() {
  const user = getUser();
  // driverRefId is stored as a number from the backend
  const driverId = Number(user?.driverRefId);

  const [myDeliveries, setMyDeliveries] = useState([]);
  const [recentNotifs, setRecentNotifs] = useState([]);
  const [toast, setToast] = useState('');
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const [cargoRes, notifRes] = await Promise.all([getAllCargo(), getAllNotifs()]);
      // Number() ensures type-safe comparison — JSON numbers vs possible string mismatch
      const mine = cargoRes.data.filter(c => Number(c.driverId) === driverId);
      setMyDeliveries(mine);
      setRecentNotifs(notifRes.data.slice(-5).reverse());
    } catch (e) {
      console.error('Load error:', e);
    }
    setLoading(false);
  }, [driverId]);

  useEffect(() => { load(); }, [load]);

  const updateStatus = async (cargoId, newStatus) => {
    try {
      await updateCargo(cargoId, { status: newStatus });
      setToast(`✅ Status updated to ${newStatus}`);
      await load(); // reload immediately after update
    } catch {
      setToast('❌ Failed to update status');
    }
  };

  const stats = {
    total:     myDeliveries.length,
    pending:   myDeliveries.filter(c => c.status === 'PENDING').length,
    transit:   myDeliveries.filter(c => c.status === 'IN_TRANSIT').length,
    delivered: myDeliveries.filter(c => c.status === 'DELIVERED').length,
  };

  const active    = myDeliveries.filter(c => c.status !== 'DELIVERED');
  const completed = myDeliveries.filter(c => c.status === 'DELIVERED');

  const statusBadge = (s) => {
    if (s === 'IN_TRANSIT') return <span className="badge badge-transit">In Transit</span>;
    if (s === 'DELIVERED')  return <span className="badge badge-delivered">Delivered</span>;
    return <span className="badge badge-pending">Pending</span>;
  };

  return (
    <Layout>
      <Toast message={toast} onClose={() => setToast('')} />

      <div style={{ marginBottom: 28 }}>
        <div style={{ fontSize: 12, color: 'var(--text-dim)', marginBottom: 4 }}>Driver Portal</div>
        <div className="page-title" style={{ color: 'var(--blue)' }}>{user?.name} 🚛</div>
        <div style={{ color: 'var(--text-dim)', fontSize: 13, marginTop: 4 }}>
          Your delivery dashboard — Driver ID #{driverId || '—'}
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 28 }}>
        {[
          { label: 'Assigned',   value: stats.total,     color: 'var(--blue)' },
          { label: 'Pending',    value: stats.pending,   color: 'var(--orange)' },
          { label: 'In Transit', value: stats.transit,   color: 'var(--blue)' },
          { label: 'Delivered',  value: stats.delivered, color: 'var(--green)' },
        ].map(s => (
          <div key={s.label} className="card" style={{ borderTop: `3px solid ${s.color}`, padding: 16, textAlign: 'center' }}>
            <div style={{ fontSize: '1.8rem', fontFamily: 'Bebas Neue', letterSpacing: 2, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: 11, color: 'var(--text-dim)', marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: 48, color: 'var(--text-dim)' }}>Loading deliveries...</div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20 }}>
          {/* Active deliveries */}
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: 2, color: 'var(--text-dim)', textTransform: 'uppercase', marginBottom: 14 }}>
              Active Deliveries ({active.length})
            </div>

            {active.length === 0 ? (
              <div className="card">
                <div className="empty">
                  <div className="empty-icon">🚛</div>
                  <div>No active deliveries assigned</div>
                  <div style={{ fontSize: 12, marginTop: 8, color: 'var(--text-dim)' }}>
                    {driverId ? `Driver ID: #${driverId}` : 'No driver ID linked to your account'}
                  </div>
                </div>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {active.map(c => (
                  <div key={c.id} className="card"
                    style={{ borderLeft: `3px solid ${c.status === 'IN_TRANSIT' ? 'var(--blue)' : 'var(--orange)'}` }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 4 }}>{c.content}</div>
                        <div style={{ fontSize: 12, color: 'var(--text-dim)', display: 'flex', gap: 14 }}>
                          <span>#{c.id}</span>
                          <span>{c.size}</span>
                          <span>📍 {c.destination}</span>
                          {c.customerName && <span>👤 {c.customerName}</span>}
                        </div>
                      </div>
                      {statusBadge(c.status)}
                    </div>

                    {/* Status action buttons */}
                    <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                      {c.status === 'PENDING' && (
                        <button className="btn btn-blue"
                          style={{ fontSize: 13, padding: '8px 18px' }}
                          onClick={() => updateStatus(c.id, 'IN_TRANSIT')}>
                          ▶ Start Delivery
                        </button>
                      )}
                      {c.status === 'IN_TRANSIT' && (
                        <button className="btn btn-green"
                          style={{ fontSize: 13, padding: '8px 18px' }}
                          onClick={() => updateStatus(c.id, 'DELIVERED')}>
                          ✅ Mark as Delivered
                        </button>
                      )}
                      <span style={{ fontSize: 11, color: 'var(--text-dim)' }}>
                        {c.status === 'PENDING' ? 'Click to begin delivery' : 'Click when delivered to customer'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Completed */}
            {completed.length > 0 && (
              <div style={{ marginTop: 22 }}>
                <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: 2, color: 'var(--text-dim)', textTransform: 'uppercase', marginBottom: 12 }}>
                  Completed ({completed.length})
                </div>
                {completed.map(c => (
                  <div key={c.id} className="card"
                    style={{ marginBottom: 8, opacity: 0.65, borderLeft: '3px solid var(--green)', padding: '11px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontWeight: 500, fontSize: 13 }}>{c.content}</div>
                      <div style={{ fontSize: 11, color: 'var(--text-dim)', marginTop: 2 }}>#{c.id} · 📍 {c.destination}</div>
                    </div>
                    <span className="badge badge-delivered">Delivered</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Notifications panel */}
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: 2, color: 'var(--text-dim)', textTransform: 'uppercase', marginBottom: 14 }}>
              Recent Notifications
            </div>
            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
              {recentNotifs.length === 0 ? (
                <div className="empty" style={{ padding: 28 }}>
                  <div style={{ fontSize: '2rem' }}>🔔</div>
                  <div style={{ marginTop: 8 }}>No notifications</div>
                </div>
              ) : (
                recentNotifs.map(n => (
                  <div key={n.id} style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', opacity: n.read ? 0.6 : 1 }}>
                    {!n.read && <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--red)', display: 'inline-block', marginRight: 8, verticalAlign: 'middle' }} />}
                    <div style={{ fontSize: 12, marginBottom: 4, display: 'inline' }}>{n.message}</div>
                    <div style={{ fontSize: 10, color: 'var(--text-dim)', marginTop: 4 }}>🕐 {n.createdAt}</div>
                    {!n.read && (
                      <button style={{ marginTop: 6, fontSize: 10, background: 'none', border: 'none', color: 'var(--gold)', cursor: 'pointer', padding: 0 }}
                        onClick={async () => { await markRead(n.id); load(); }}>
                        Mark as read
                      </button>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}
