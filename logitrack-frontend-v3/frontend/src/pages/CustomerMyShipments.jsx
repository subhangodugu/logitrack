import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import { getCustomerCargo } from '../api/api';
import { getUser } from '../auth';

export default function CustomerMyShipments() {
  const user = getUser();
  const [cargo, setCargo] = useState([]);

  useEffect(() => {
    if (user?.email) getCustomerCargo(user.email).then(r => setCargo(r.data)).catch(() => {});
  }, [user?.email]);

  const statusBadge = (s) => {
    if (s === 'IN_TRANSIT') return <span className="badge badge-transit">In Transit</span>;
    if (s === 'DELIVERED')  return <span className="badge badge-delivered">Delivered</span>;
    return <span className="badge badge-pending">Pending</span>;
  };

  return (
    <Layout>
      <div style={{ marginBottom: 28 }}>
        <div className="page-title" style={{ color: 'var(--green)' }}>My Shipments</div>
        <div style={{ color: 'var(--text-dim)', fontSize: 13, marginTop: 4 }}>
          All shipments for: <span style={{ color: 'var(--green)' }}>{user?.email}</span>
        </div>
      </div>

      {cargo.length === 0 ? (
        <div className="card">
          <div className="empty">
            <div className="empty-icon">📭</div>
            <div>No shipments found for your email</div>
            <div style={{ fontSize: 12, color: 'var(--text-dim)', marginTop: 6 }}>{user?.email}</div>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {cargo.map(c => (
            <div key={c.id} className="card" style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              <div style={{ width: 50, height: 50, background: 'var(--bg3)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, flexShrink: 0 }}>📦</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600 }}>{c.content}</div>
                <div style={{ fontSize: 12, color: 'var(--text-dim)', marginTop: 4, display: 'flex', gap: 14 }}>
                  <span>#{c.id}</span>
                  <span>{c.size}</span>
                  <span>📍 {c.destination}</span>
                  {c.driverId && <span style={{ color: 'var(--green)' }}>🚛 Driver assigned</span>}
                </div>
              </div>
              {statusBadge(c.status)}
            </div>
          ))}
        </div>
      )}
    </Layout>
  );
}
