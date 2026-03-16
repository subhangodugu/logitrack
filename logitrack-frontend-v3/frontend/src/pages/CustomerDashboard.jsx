import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { getCustomerCargo, trackCargo } from '../api/api';
import { getUser } from '../auth';

export default function CustomerDashboard() {
  const navigate = useNavigate();
  const user = getUser();
  const [myCargo,     setMyCargo]     = useState([]);
  const [quickId,     setQuickId]     = useState('');
  const [quickResult, setQuickResult] = useState(null);
  const [quickError,  setQuickError]  = useState('');

  useEffect(() => {
    if (user?.email) getCustomerCargo(user.email).then(r => setMyCargo(r.data)).catch(() => {});
  }, [user?.email]);

  const handleQuickTrack = async () => {
    if (!quickId) return;
    setQuickError(''); setQuickResult(null);
    try {
      const r = await trackCargo(quickId);
      if (r.data.error) { setQuickError(r.data.error); return; }
      setQuickResult(r.data);
    } catch { setQuickError('Cargo not found'); }
  };

  const stats = {
    total:     myCargo.length,
    pending:   myCargo.filter(c => c.status === 'PENDING').length,
    transit:   myCargo.filter(c => c.status === 'IN_TRANSIT').length,
    delivered: myCargo.filter(c => c.status === 'DELIVERED').length,
  };

  const statusBadge = (s) => {
    if (s === 'IN_TRANSIT') return <span className="badge badge-transit">In Transit</span>;
    if (s === 'DELIVERED')  return <span className="badge badge-delivered">Delivered</span>;
    return <span className="badge badge-pending">Pending</span>;
  };

  const stepIdx = s => s === 'PENDING' ? 0 : s === 'IN_TRANSIT' ? 1 : 2;

  return (
    <Layout>
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontSize: 12, color: 'var(--text-dim)', marginBottom: 4 }}>Customer Portal</div>
        <div className="page-title" style={{ color: 'var(--green)' }}>Welcome, {user?.name} 👤</div>
        <div style={{ color: 'var(--text-dim)', fontSize: 13, marginTop: 4 }}>Track your shipments and delivery progress</div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 28 }}>
        {[
          { label: 'My Shipments', value: stats.total,     color: 'var(--blue)' },
          { label: 'Pending',      value: stats.pending,   color: 'var(--orange)' },
          { label: 'In Transit',   value: stats.transit,   color: 'var(--blue)' },
          { label: 'Delivered',    value: stats.delivered, color: 'var(--green)' },
        ].map(s => (
          <div key={s.label} className="card" style={{ borderTop: `3px solid ${s.color}`, padding: 16, textAlign: 'center' }}>
            <div style={{ fontSize: '1.8rem', fontFamily: 'Bebas Neue', color: s.color, letterSpacing: 2 }}>{s.value}</div>
            <div style={{ fontSize: 11, color: 'var(--text-dim)', marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Quick Track */}
        <div>
          <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: 2, color: 'var(--text-dim)', textTransform: 'uppercase', marginBottom: 14 }}>Quick Track</div>
          <div className="card" style={{ borderTop: '3px solid var(--green)' }}>
            <div style={{ display: 'flex', gap: 10, marginBottom: 12 }}>
              <input className="field" placeholder="Enter Cargo ID" value={quickId}
                onChange={e => setQuickId(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleQuickTrack()} style={{ flex: 1 }} />
              <button className="btn btn-green" onClick={handleQuickTrack}>Track</button>
            </div>
            {quickError && <div style={{ color: 'var(--red)', fontSize: 13 }}>⚠️ {quickError}</div>}
            {quickResult && (
              <div style={{ background: 'var(--bg3)', borderRadius: 8, padding: 14 }}>
                <div style={{ fontWeight: 600, marginBottom: 4 }}>{quickResult.content}</div>
                <div style={{ fontSize: 12, color: 'var(--text-dim)', marginBottom: 10 }}>📍 {quickResult.destination}</div>
                {statusBadge(quickResult.status)}
                {/* Progress */}
                <div style={{ display: 'flex', alignItems: 'center', marginTop: 12, gap: 4 }}>
                  {['PENDING','IN_TRANSIT','DELIVERED'].map((s, i) => {
                    const done = i <= stepIdx(quickResult.status);
                    return (
                      <React.Fragment key={s}>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
                          <div style={{ width: 22, height: 22, borderRadius: '50%', background: done ? 'var(--green)' : 'var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, color: done ? '#fff' : 'var(--text-dim)', fontWeight: 700 }}>
                            {i < stepIdx(quickResult.status) ? '✓' : i + 1}
                          </div>
                          <div style={{ fontSize: 8, color: done ? 'var(--green)' : 'var(--text-dim)', whiteSpace: 'nowrap' }}>{s.replace('_',' ')}</div>
                        </div>
                        {i < 2 && <div style={{ flex: 1, height: 2, background: i < stepIdx(quickResult.status) ? 'var(--green)' : 'var(--border)', marginBottom: 14 }} />}
                      </React.Fragment>
                    );
                  })}
                </div>
                {quickResult.driverName && quickResult.driverName !== 'Not yet assigned' && (
                  <div style={{ marginTop: 10, fontSize: 12, color: 'var(--text-dim)' }}>
                    🚛 {quickResult.driverName} {quickResult.driverPhone && `· ${quickResult.driverPhone}`}
                  </div>
                )}
              </div>
            )}
            <button className="btn btn-ghost" style={{ marginTop: 12, width: '100%', justifyContent: 'center', fontSize: 13 }} onClick={() => navigate('/customer/track')}>
              Advanced Tracking →
            </button>
          </div>
        </div>

        {/* My cargo list */}
        <div>
          <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: 2, color: 'var(--text-dim)', textTransform: 'uppercase', marginBottom: 14 }}>
            Your Shipments
          </div>
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            {myCargo.length === 0 ? (
              <div className="empty" style={{ padding: 30 }}>
                <div style={{ fontSize: '2rem' }}>📭</div>
                <div style={{ marginTop: 8 }}>No shipments found</div>
                <div style={{ fontSize: 11, color: 'var(--text-dim)', marginTop: 4 }}>{user?.email}</div>
              </div>
            ) : (
              myCargo.map(c => (
                <div key={c.id} style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontWeight: 500, fontSize: 13 }}>{c.content}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-dim)', marginTop: 2 }}>#{c.id} · 📍 {c.destination}</div>
                  </div>
                  {statusBadge(c.status)}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
