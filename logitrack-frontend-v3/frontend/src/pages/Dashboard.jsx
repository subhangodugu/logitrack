import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import { getAllCargo, getAllDrivers, getUnreadCount } from '../api/api';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ cargo: 0, drivers: 0, pending: 0, delivered: 0, notifs: 0 });

  useEffect(() => {
    Promise.all([getAllCargo(), getAllDrivers(), getUnreadCount()])
      .then(([c, d, n]) => {
        const cargo = c.data;
        setStats({
          cargo:     cargo.length,
          drivers:   d.data.length,
          pending:   cargo.filter(x => x.status === 'PENDING').length,
          delivered: cargo.filter(x => x.status === 'DELIVERED').length,
          notifs:    n.data.count,
        });
      }).catch(() => {});
  }, []);

  const cards = [
    { label: 'Total Cargo',     value: stats.cargo,     icon: '📦', color: 'var(--blue)',   path: '/cargo' },
    { label: 'Active Drivers',  value: stats.drivers,   icon: '🚛', color: 'var(--gold)',   path: '/drivers' },
    { label: 'Pending',         value: stats.pending,   icon: '⏳', color: 'var(--orange)', path: '/cargo' },
    { label: 'Delivered',       value: stats.delivered, icon: '✅', color: 'var(--green)',  path: '/cargo' },
    { label: 'Notifications',   value: stats.notifs,    icon: '🔔', color: 'var(--red)',    path: '/notifications' },
  ];

  const team = [
    { name: 'Charanya',         role: 'Cargo CRUD',           icon: '📦', ops: ['createCargo()', 'updateCargo()', 'deleteCargo()', 'assignCargoToDriver()'] },
    { name: 'Bhavana',          role: 'Cargo Repository',     icon: '🗄️', ops: ['saveCargo()', 'findCargoById()', 'findAllCargo()', 'deleteCargo()'] },
    { name: 'Suma & Triveni',   role: 'Driver Management',    icon: '🚛', ops: ['addDriver()', 'updateDriver()', 'deleteDriver()', 'getDriverById()', 'getAllDrivers()'] },
    { name: 'Jaya',             role: 'Customer Tracking',    icon: '🔍', ops: ['trackCargo()', 'getCargoStatus()', 'getCustomerCargo()'] },
    { name: 'Sujani',           role: 'Notifications',        icon: '🔔', ops: ['sendNotification()', 'markAsRead()', 'getUnreadCount()'] },
  ];

  return (
    <Layout>
      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <div className="page-title">Dashboard</div>
        <div style={{ color: 'var(--text-dim)', marginTop: 4 }}>
          Welcome to LogiTrack — Logistics Management System
        </div>
      </div>

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 16, marginBottom: 36 }}>
        {cards.map(c => (
          <div
            key={c.label}
            className="card"
            onClick={() => navigate(c.path)}
            style={{ cursor: 'pointer', borderTop: `3px solid ${c.color}`, transition: 'transform 0.15s' }}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-3px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <div style={{ fontSize: 28, marginBottom: 8 }}>{c.icon}</div>
            <div style={{ fontSize: '2rem', fontFamily: 'Bebas Neue', color: c.color, letterSpacing: 2 }}>
              {c.value}
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-dim)', marginTop: 2 }}>{c.label}</div>
          </div>
        ))}
      </div>

      {/* Team assignments */}
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontSize: 13, fontWeight: 600, letterSpacing: 2, color: 'var(--text-dim)', textTransform: 'uppercase', marginBottom: 16 }}>
          Team Assignments
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          {team.map(m => (
            <div key={m.name} className="card" style={{ borderLeft: '3px solid var(--gold)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <span style={{ fontSize: 22 }}>{m.icon}</span>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 15, color: 'var(--gold)' }}>{m.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-dim)' }}>{m.role}</div>
                </div>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {m.ops.map(op => (
                  <span key={op} style={{
                    background: 'var(--bg3)', border: '1px solid var(--border)',
                    borderRadius: 6, padding: '3px 9px', fontSize: 11, color: 'var(--gold2)',
                    fontFamily: 'monospace',
                  }}>{op}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
