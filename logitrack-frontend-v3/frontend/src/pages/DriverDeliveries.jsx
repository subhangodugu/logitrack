import React, { useEffect, useState, useCallback } from 'react';
import Layout from '../components/Layout';
import Toast from '../components/Toast';
import { getAllCargo, updateCargo } from '../api/api';
import { getUser } from '../auth';

export default function DriverDeliveries() {
  const user = getUser();
  const driverId = Number(user?.driverRefId);

  const [deliveries, setDeliveries] = useState([]);
  const [filter,     setFilter]     = useState('ALL');
  const [toast,      setToast]      = useState('');
  const [loading,    setLoading]    = useState(true);

  const load = useCallback(async () => {
    try {
      const res = await getAllCargo();
      // Number() comparison prevents string vs number mismatch
      setDeliveries(res.data.filter(c => Number(c.driverId) === driverId));
    } catch {}
    setLoading(false);
  }, [driverId]);

  useEffect(() => { load(); }, [load]);

  const updateStatus = async (id, status) => {
    try {
      await updateCargo(id, { status });
      setToast(`Cargo #${id} → ${status}`);
      await load();
    } catch {
      setToast('Failed to update status');
    }
  };

  const filtered = filter === 'ALL'
    ? deliveries
    : deliveries.filter(c => c.status === filter);

  const counts = {
    ALL:        deliveries.length,
    PENDING:    deliveries.filter(c => c.status === 'PENDING').length,
    IN_TRANSIT: deliveries.filter(c => c.status === 'IN_TRANSIT').length,
    DELIVERED:  deliveries.filter(c => c.status === 'DELIVERED').length,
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
          <div className="page-title" style={{ color: 'var(--blue)' }}>My Deliveries</div>
          <div style={{ color: 'var(--text-dim)', fontSize: 13, marginTop: 4 }}>
            All cargo assigned to you — Driver ID #{driverId || '—'}
          </div>
        </div>
        {/* Filter tabs */}
        <div style={{ display: 'flex', gap: 8 }}>
          {[
            { key: 'ALL',        label: `All (${counts.ALL})` },
            { key: 'PENDING',    label: `Pending (${counts.PENDING})` },
            { key: 'IN_TRANSIT', label: `In Transit (${counts.IN_TRANSIT})` },
            { key: 'DELIVERED',  label: `Delivered (${counts.DELIVERED})` },
          ].map(f => (
            <button key={f.key}
              onClick={() => setFilter(f.key)}
              className={`btn ${filter === f.key ? 'btn-blue' : 'btn-ghost'}`}
              style={{ fontSize: 12, padding: '6px 12px' }}>
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: 48, color: 'var(--text-dim)' }}>Loading...</div>
      ) : filtered.length === 0 ? (
        <div className="card">
          <div className="empty">
            <div className="empty-icon">📦</div>
            <div>No deliveries found</div>
            <div style={{ fontSize: 12, marginTop: 8, color: 'var(--text-dim)' }}>
              {deliveries.length === 0
                ? `No cargo assigned to Driver #${driverId} yet`
                : `No ${filter.replace('_',' ')} cargo`}
            </div>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {filtered.map(c => (
            <div key={c.id} className="card"
              style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              {/* Icon */}
              <div style={{ width: 50, height: 50, borderRadius: 12, background: 'var(--bg3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, flexShrink: 0 }}>
                📦
              </div>

              {/* Info */}
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 4 }}>{c.content}</div>
                <div style={{ fontSize: 12, color: 'var(--text-dim)', display: 'flex', gap: 16 }}>
                  <span>#{c.id}</span>
                  <span>{c.size}</span>
                  <span>📍 {c.destination}</span>
                  {c.customerName && <span>👤 {c.customerName}</span>}
                </div>
              </div>

              {/* Status badge */}
              {statusBadge(c.status)}

              {/* Action button */}
              <div style={{ flexShrink: 0 }}>
                {c.status === 'PENDING' && (
                  <button className="btn btn-blue"
                    style={{ fontSize: 13, padding: '8px 16px' }}
                    onClick={() => updateStatus(c.id, 'IN_TRANSIT')}>
                    ▶ Start Delivery
                  </button>
                )}
                {c.status === 'IN_TRANSIT' && (
                  <button className="btn btn-green"
                    style={{ fontSize: 13, padding: '8px 16px' }}
                    onClick={() => updateStatus(c.id, 'DELIVERED')}>
                    ✅ Mark Delivered
                  </button>
                )}
                {c.status === 'DELIVERED' && (
                  <span style={{ fontSize: 13, color: 'var(--green)', fontWeight: 500 }}>
                    ✓ Complete
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </Layout>
  );
}
