import React, { useState } from 'react';
import Layout from '../components/Layout';
import { trackCargo, getCargoStatus, getCustomerCargo } from '../api/api';

export default function TrackPage() {
  const [tab,          setTab]         = useState('track');
  const [cargoId,      setCargoId]     = useState('');
  const [statusId,     setStatusId]    = useState('');
  const [email,        setEmail]       = useState('');
  const [trackResult,  setTrackResult] = useState(null);
  const [statusResult, setStatusResult]= useState(null);
  const [myCargoList,  setMyCargoList] = useState(null);
  const [error,        setError]       = useState('');

  const clearAll = () => { setError(''); setTrackResult(null); setStatusResult(null); setMyCargoList(null); };

  const handleTrack = async () => {
    if (!cargoId) { setError('Enter a Cargo ID'); return; }
    clearAll();
    try {
      const r = await trackCargo(cargoId);
      if (r.data.error) { setError(r.data.error); return; }
      setTrackResult(r.data);
    } catch { setError('Cargo not found for this ID'); }
  };

  const handleStatus = async () => {
    if (!statusId) { setError('Enter a Cargo ID'); return; }
    clearAll();
    try {
      const r = await getCargoStatus(statusId);
      setStatusResult(r.data);
    } catch { setError('Cargo not found'); }
  };

  const handleMycargo = async () => {
    if (!email) { setError('Enter your email'); return; }
    clearAll();
    try {
      const r = await getCustomerCargo(email);
      setMyCargoList(r.data);
    } catch { setError('Error fetching cargo'); }
  };

  const statusBadge = (s) => {
    if (s === 'IN_TRANSIT') return <span className="badge badge-transit">In Transit</span>;
    if (s === 'DELIVERED')  return <span className="badge badge-delivered">Delivered</span>;
    return <span className="badge badge-pending">Pending</span>;
  };

  const stepIdx = s => s === 'PENDING' ? 0 : s === 'IN_TRANSIT' ? 1 : 2;

  const TABS = [
    { key: 'track',  label: '🔍 trackCargo()',       desc: 'Full tracking info by cargo ID' },
    { key: 'status', label: '📊 getCargoStatus()',   desc: 'Quick status check' },
    { key: 'mycar',  label: '📦 getCustomerCargo()', desc: 'All shipments by email' },
  ];

  return (
    <Layout>
      <div style={{ marginBottom: 28 }}>
        <div className="page-title">Cargo Tracking</div>
        <div style={{ color: 'var(--text-dim)', fontSize: 13, marginTop: 4 }}>
          Track cargo status and shipment details
        </div>
      </div>

      <div style={{ display: 'flex', gap: 10, marginBottom: 24 }}>
        {TABS.map(t => (
          <button key={t.key} onClick={() => { setTab(t.key); clearAll(); }}
            className={`btn ${tab === t.key ? 'btn-gold' : 'btn-ghost'}`}>
            {t.label}
          </button>
        ))}
      </div>

      {/* trackCargo */}
      {tab === 'track' && (
        <div className="card" style={{ borderTop: '3px solid var(--gold)', maxWidth: 640 }}>
          <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 16, color: 'var(--gold)' }}>🔍 trackCargo() — Full Shipment Details</div>
          <div style={{ display: 'flex', gap: 10 }}>
            <input className="field" placeholder="Enter cargo ID e.g. 1" value={cargoId}
              onChange={e => setCargoId(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleTrack()} style={{ flex: 1 }} />
            <button className="btn btn-gold" onClick={handleTrack}>Track</button>
          </div>
          {error && <div style={{ marginTop: 12, color: 'var(--red)', fontSize: 13 }}>⚠️ {error}</div>}

          {trackResult && (
            <div style={{ marginTop: 22 }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: 24 }}>
                {['PENDING', 'IN_TRANSIT', 'DELIVERED'].map((s, i) => {
                  const done = i <= stepIdx(trackResult.status);
                  return (
                    <React.Fragment key={s}>
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                        <div style={{ width: 34, height: 34, borderRadius: '50%', background: done ? 'var(--gold)' : 'var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, color: done ? '#000' : 'var(--text-dim)', fontWeight: 700 }}>
                          {i < stepIdx(trackResult.status) ? '✓' : i + 1}
                        </div>
                        <div style={{ fontSize: 9, color: done ? 'var(--gold)' : 'var(--text-dim)', letterSpacing: 0.5, whiteSpace: 'nowrap' }}>{s.replace('_',' ')}</div>
                      </div>
                      {i < 2 && <div style={{ flex: 1, height: 2, margin: '0 6px', marginBottom: 18, background: i < stepIdx(trackResult.status) ? 'var(--gold)' : 'var(--border)' }} />}
                    </React.Fragment>
                  );
                })}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                {[
                  { label: 'Cargo ID',     value: `#${trackResult.cargoId}` },
                  { label: 'Status',       value: statusBadge(trackResult.status) },
                  { label: 'Content',      value: trackResult.content },
                  { label: 'Size',         value: trackResult.size },
                  { label: 'Destination',  value: `📍 ${trackResult.destination}` },
                  { label: 'Customer',     value: trackResult.customerName || '—' },
                  { label: 'Driver',       value: trackResult.driverName || 'Not assigned' },
                  { label: 'Driver Phone', value: trackResult.driverPhone || '—' },
                ].map(f => (
                  <div key={f.label} style={{ background: 'var(--bg3)', borderRadius: 8, padding: '10px 14px' }}>
                    <div style={{ fontSize: 10, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 }}>{f.label}</div>
                    <div style={{ fontSize: 14, fontWeight: 500 }}>{f.value}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* getCargoStatus */}
      {tab === 'status' && (
        <div className="card" style={{ borderTop: '3px solid var(--blue)', maxWidth: 480 }}>
          <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 16, color: 'var(--blue)' }}>📊 getCargoStatus() — Quick Status Check</div>
          <div style={{ display: 'flex', gap: 10 }}>
            <input className="field" placeholder="Enter cargo ID" value={statusId}
              onChange={e => setStatusId(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleStatus()} style={{ flex: 1 }} />
            <button className="btn btn-blue" onClick={handleStatus}>Check</button>
          </div>
          {error && <div style={{ marginTop: 12, color: 'var(--red)', fontSize: 13 }}>⚠️ {error}</div>}
          {statusResult && (
            <div style={{ marginTop: 18, background: 'var(--bg3)', borderRadius: 10, padding: 20 }}>
              <div style={{ fontSize: 13, color: 'var(--text-dim)', marginBottom: 8 }}>Cargo #{statusResult.cargoId} — {statusResult.content}</div>
              {statusBadge(statusResult.status)}
            </div>
          )}
        </div>
      )}

      {/* getCustomerCargo */}
      {tab === 'mycar' && (
        <div className="card" style={{ borderTop: '3px solid var(--green)', maxWidth: 700 }}>
          <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 16, color: 'var(--green)' }}>📦 getCustomerCargo() — All Shipments by Email</div>
          <div style={{ display: 'flex', gap: 10 }}>
            <input className="field" placeholder="customer@email.com" value={email}
              onChange={e => setEmail(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleMycargo()} style={{ flex: 1 }} />
            <button className="btn btn-green" onClick={handleMycargo}>Find</button>
          </div>
          {error && <div style={{ marginTop: 12, color: 'var(--red)', fontSize: 13 }}>⚠️ {error}</div>}
          {myCargoList !== null && (
            myCargoList.length === 0
              ? <div className="empty" style={{ marginTop: 16 }}><div className="empty-icon">📭</div><div>No cargo found for this email</div></div>
              : <div style={{ marginTop: 14 }}>
                  {myCargoList.map(c => (
                    <div key={c.id} style={{ background: 'var(--bg3)', borderRadius: 8, padding: '12px 16px', marginBottom: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <div style={{ fontWeight: 500 }}>#{c.id} — {c.content}</div>
                        <div style={{ fontSize: 12, color: 'var(--text-dim)', marginTop: 3 }}>📍 {c.destination} &nbsp;·&nbsp; {c.size}</div>
                      </div>
                      {statusBadge(c.status)}
                    </div>
                  ))}
                </div>
          )}
        </div>
      )}
    </Layout>
  );
}
