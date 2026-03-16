import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { loginAPI } from '../api/api';
import { saveUser } from '../auth';

export default function LoginPage() {
  const navigate = useNavigate();
  const [form,    setForm]    = useState({ username: '', password: '' });
  const [error,   setError]   = useState('');
  const [loading, setLoading] = useState(false);

  const handle = async () => {
    if (!form.username || !form.password) { setError('Enter username and password'); return; }
    setLoading(true); setError('');
    try {
      const res  = await loginAPI(form);
      const data = res.data;
      if (!data.success) { setError(data.message); setLoading(false); return; }
      saveUser(data);
      if (data.role === 'ADMIN')    navigate('/admin/dashboard');
      else if (data.role === 'DRIVER')   navigate('/driver/dashboard');
      else navigate('/customer/dashboard');
    } catch { setError('Server error — make sure backend is running on port 8080'); }
    setLoading(false);
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
      {/* Background blobs */}
      <div style={{ position: 'absolute', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(240,180,41,0.07) 0%, transparent 70%)', top: -150, left: -150, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(59,130,246,0.06) 0%, transparent 70%)', bottom: -100, right: -100, pointerEvents: 'none' }} />

      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ width: 64, height: 64, background: 'var(--gold)', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, margin: '0 auto 14px', boxShadow: '0 0 40px rgba(240,180,41,0.35)' }}>🚚</div>
          <div style={{ fontFamily: 'Bebas Neue', fontSize: '2.4rem', letterSpacing: 5, color: 'var(--gold)' }}>LOGITRACK</div>
          <div style={{ fontSize: 11, color: 'var(--text-dim)', letterSpacing: 2, marginTop: 2 }}>LOGISTICS MANAGEMENT SYSTEM</div>
        </div>

        {/* Card */}
        <div className="card" style={{ borderTop: '3px solid var(--gold)', width: 380 }}>
          <div style={{ fontWeight: 600, fontSize: 18, marginBottom: 4 }}>Sign In</div>
          <div style={{ fontSize: 13, color: 'var(--text-dim)', marginBottom: 22 }}>Enter your credentials to continue</div>

          <label className="label">Username</label>
          <input className="field" placeholder="Your username" autoFocus
            value={form.username} onChange={e => setForm({...form, username: e.target.value})}
            onKeyDown={e => e.key === 'Enter' && handle()} />

          <label className="label" style={{ marginTop: 14 }}>Password</label>
          <input className="field" type="password" placeholder="Your password"
            value={form.password} onChange={e => setForm({...form, password: e.target.value})}
            onKeyDown={e => e.key === 'Enter' && handle()} />

          {error && (
            <div style={{ marginTop: 12, padding: '10px 14px', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 8, fontSize: 13, color: 'var(--red)' }}>
              ⚠️ {error}
            </div>
          )}

          <button className="btn btn-gold btn-full" onClick={handle} disabled={loading}
            style={{ marginTop: 20, padding: 13, fontSize: 15 }}>
            {loading ? 'Signing in...' : 'Sign In →'}
          </button>

          <div style={{ textAlign: 'center', marginTop: 16, fontSize: 13, color: 'var(--text-dim)' }}>
            No account?{' '}
            <Link to="/register" style={{ color: 'var(--gold)', textDecoration: 'none', fontWeight: 600 }}>
              Register here
            </Link>
          </div>
        </div>

        {/* Role pills */}
        <div style={{ marginTop: 20, display: 'flex', gap: 10 }}>
          {[
            { role: 'ADMIN',    icon: '🏢', color: 'var(--gold)' },
            { role: 'DRIVER',   icon: '🚛', color: 'var(--blue)' },
            { role: 'CUSTOMER', icon: '👤', color: 'var(--green)' },
          ].map(r => (
            <div key={r.role} style={{ padding: '5px 14px', borderRadius: 20, fontSize: 11, background: 'var(--bg2)', border: `1px solid ${r.color}30`, color: r.color }}>
              {r.icon} {r.role}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
