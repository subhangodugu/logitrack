import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { getAllCargo, getAllDrivers, getUnreadCount } from '../api/api';
import { getUser } from '../auth';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const user = getUser();
  const [stats, setStats]   = useState({ cargo: 0, drivers: 0, pending: 0, transit: 0, delivered: 0, notifs: 0 });
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    Promise.all([getAllCargo(), getAllDrivers(), getUnreadCount()])
      .then(([c, d, n]) => {
        const cargo = c.data;
        setStats({
          cargo: cargo.length, drivers: d.data.length,
          pending:   cargo.filter(x => x.status === 'PENDING').length,
          transit:   cargo.filter(x => x.status === 'IN_TRANSIT').length,
          delivered: cargo.filter(x => x.status === 'DELIVERED').length,
          notifs: n.data.count,
        });
        setRecent(cargo.slice(-5).reverse());
      }).catch(() => {});
  }, []);

  const STATS = [
    { label: 'Total Cargo',   value: stats.cargo,     icon: '📦', color: 'var(--blue)',   path: '/admin/cargo' },
    { label: 'Drivers',       value: stats.drivers,   icon: '🚛', color: 'var(--gold)',   path: '/admin/drivers' },
    { label: 'Pending',       value: stats.pending,   icon: '⏳', color: 'var(--orange)', path: '/admin/cargo' },
    { label: 'In Transit',    value: stats.transit,   icon: '🚀', color: 'var(--blue)',   path: '/admin/cargo' },
    { label: 'Delivered',     value: stats.delivered, icon: '✅', color: 'var(--green)',  path: '/admin/cargo' },
    { label: 'Notifications', value: stats.notifs,    icon: '🔔', color: 'var(--red)',    path: '/admin/notifications' },
  ];

  const MODULES = [
    { title: 'Cargo Management',  icon: '📦', color: 'var(--gold)',   path: '/admin/cargo',
      desc: 'Create, update, delete and assign cargo to drivers',
      ops: ['createCargo()', 'updateCargo()', 'deleteCargo()', 'assignCargoToDriver()', 'saveCargo()', 'findCargoById()', 'findAllCargo()'] },
    { title: 'Driver Management', icon: '🚛', color: 'var(--orange)', path: '/admin/drivers',
      desc: 'Add, update and manage delivery drivers',
      ops: ['addDriver()', 'updateDriver()', 'deleteDriver()', 'getDriverById()', 'getAllDrivers()'] },
    { title: 'Cargo Tracking',    icon: '🔍', color: 'var(--green)',  path: '/admin/track',
      desc: 'Track cargo status and customer shipments',
      ops: ['trackCargo()', 'getCargoStatus()', 'getCustomerCargo()'] },
    { title: 'Notifications',     icon: '🔔', color: 'var(--red)',    path: '/admin/notifications',
      desc: 'Send and manage system notifications',
      ops: ['sendNotification()', 'markAsRead()', 'getUnreadCount()'] },
    { title: 'Authentication',    icon: '🔐', color: 'var(--blue)',   path: '/login',
      desc: 'User login, registration and session management',
      ops: ['login()', 'register()', 'logout()'] },
  ];

  const statusBadge = (s) => {
    if (s === 'IN_TRANSIT') return <span className="badge badge-transit">In Transit</span>;
    if (s === 'DELIVERED')  return <span className="badge badge-delivered">Delivered</span>;
    return <span className="badge badge-pending">Pending</span>;
  };

  return (
    <Layout>
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontSize: 12, color: 'var(--text-dim)', marginBottom: 4 }}>Admin Panel</div>
        <div className="page-title">Welcome, {user?.name} 👋</div>
        <div style={{ color: 'var(--text-dim)', fontSize: 13, marginTop: 4 }}>Full system overview and management</div>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 14, marginBottom: 28 }}>
        {STATS.map(s => (
          <div key={s.label} className="card" onClick={() => navigate(s.path)}
            style={{ cursor: 'pointer', borderTop: `3px solid ${s.color}`, padding: 16, transition: 'transform 0.15s' }}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-3px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
            <div style={{ fontSize: 22, marginBottom: 6 }}>{s.icon}</div>
            <div style={{ fontSize: '1.8rem', fontFamily: 'Bebas Neue', letterSpacing: 2, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: 11, color: 'var(--text-dim)', marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: 20 }}>
        {/* Modules */}
        <div>
          <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: 2, color: 'var(--text-dim)', textTransform: 'uppercase', marginBottom: 14 }}>System Modules</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {MODULES.map(m => (
              <div key={m.title} className="card" onClick={() => navigate(m.path)}
                style={{ padding: '14px 18px', cursor: 'pointer', borderLeft: `3px solid ${m.color}`, transition: 'transform 0.12s' }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateX(4px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateX(0)'}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                  <span style={{ fontSize: 22, marginTop: 2 }}>{m.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 14, color: m.color, marginBottom: 3 }}>{m.title}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-dim)', marginBottom: 8 }}>{m.desc}</div>
                    <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                      {m.ops.map(op => (
                        <span key={op} style={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 4, padding: '2px 8px', fontSize: 10, color: 'var(--text-dim)', fontFamily: 'monospace' }}>{op}</span>
                      ))}
                    </div>
                  </div>
                  <span style={{ fontSize: 12, color: 'var(--text-dim)', marginTop: 2 }}>→</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent cargo */}
        <div>
          <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: 2, color: 'var(--text-dim)', textTransform: 'uppercase', marginBottom: 14 }}>Recent Cargo</div>
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            {recent.length === 0 ? (
              <div className="empty" style={{ padding: 36 }}>
                <div className="empty-icon">📦</div>
                <div>No cargo yet</div>
                <button className="btn btn-gold" style={{ marginTop: 14, fontSize: 12 }} onClick={() => navigate('/admin/cargo')}>Create First Cargo</button>
              </div>
            ) : (
              <>
                <table className="data-table">
                  <thead><tr><th>ID</th><th>Content</th><th>Destination</th><th>Status</th></tr></thead>
                  <tbody>
                    {recent.map(c => (
                      <tr key={c.id}>
                        <td style={{ color: 'var(--text-dim)', fontFamily: 'monospace', fontSize: 12 }}>#{c.id}</td>
                        <td style={{ fontWeight: 500, fontSize: 13 }}>{c.content}</td>
                        <td style={{ color: 'var(--text-dim)', fontSize: 12 }}>📍 {c.destination}</td>
                        <td>{statusBadge(c.status)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div style={{ padding: '12px 16px', borderTop: '1px solid var(--border)' }}>
                  <button className="btn btn-ghost" style={{ fontSize: 12, width: '100%', justifyContent: 'center' }} onClick={() => navigate('/admin/cargo')}>View All Cargo →</button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
