import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerAPI } from '../api/api';

const ROLES = [
  { value: 'ADMIN',    label: 'Admin',    icon: '🏢', desc: 'Full access — manage cargo, drivers and notifications' },
  { value: 'DRIVER',   label: 'Driver',   icon: '🚛', desc: 'View assigned deliveries and update cargo status' },
  { value: 'CUSTOMER', label: 'Customer', icon: '👤', desc: 'Track shipments and view delivery progress' },
];

export default function RegisterPage() {
  const navigate = useNavigate();
  const [form,    setForm]    = useState({ username: '', password: '', email: '', name: '', role: 'CUSTOMER' });
  const [error,   setError]   = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handle = async () => {
    if (!form.username || !form.password || !form.email || !form.name) {
      setError('All fields are required'); return;
    }
    setLoading(true); setError('');
    try {
      const res = await registerAPI(form);
      if (!res.data.success) { setError(res.data.message); setLoading(false); return; }
      setSuccess('Account created successfully! Redirecting to login...');
      setTimeout(() => navigate('/login'), 1600);
    } catch { setError('Server error — make sure backend is running on port 8080'); }
    setLoading(false);
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', padding: '32px 0' }}>
      <div style={{ position: 'absolute', width: 450, height: 450, borderRadius: '50%', background: 'radial-gradient(circle, rgba(240,180,41,0.06) 0%, transparent 70%)', top: -100, right: -100, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(34,197,94,0.05) 0%, transparent 70%)', bottom: -100, left: -100, pointerEvents: 'none' }} />

      <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: 460, padding: '0 16px' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div style={{ fontFamily: 'Bebas Neue', fontSize: '2rem', letterSpacing: 5, color: 'var(--gold)' }}>🚚 LOGITRACK</div>
          <div style={{ fontSize: 11, color: 'var(--text-dim)', letterSpacing: 2 }}>CREATE YOUR ACCOUNT</div>
        </div>

        <div className="card" style={{ borderTop: '3px solid var(--gold)' }}>
          <div style={{ fontWeight: 600, fontSize: 17, marginBottom: 18 }}>Register</div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
            <div>
              <label className="label">Full Name</label>
              <input className="field" placeholder="Your full name" value={form.name}
                onChange={e => setForm({...form, name: e.target.value})} />
            </div>
            <div>
              <label className="label">Username</label>
              <input className="field" placeholder="Choose username" value={form.username}
                onChange={e => setForm({...form, username: e.target.value})} />
            </div>
            <div style={{ gridColumn: '1/-1' }}>
              <label className="label">Email</label>
              <input className="field" placeholder="your@email.com" value={form.email}
                onChange={e => setForm({...form, email: e.target.value})} />
            </div>
            <div style={{ gridColumn: '1/-1' }}>
              <label className="label">Password</label>
              <input className="field" type="password" placeholder="Choose a password" value={form.password}
                onChange={e => setForm({...form, password: e.target.value})} />
            </div>
          </div>

          {/* Role picker */}
          <label className="label" style={{ marginTop: 16 }}>Select Role</label>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 6 }}>
            {ROLES.map(r => (
              <div key={r.value} onClick={() => setForm({...form, role: r.value})}
                style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px', borderRadius: 8, cursor: 'pointer', border: `1px solid ${form.role === r.value ? 'var(--gold)' : 'var(--border)'}`, background: form.role === r.value ? 'var(--gold-dim)' : 'var(--bg3)', transition: 'all 0.15s' }}>
                <span style={{ fontSize: 22 }}>{r.icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 13, color: form.role === r.value ? 'var(--gold)' : 'var(--text)' }}>{r.label}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-dim)', marginTop: 2 }}>{r.desc}</div>
                </div>
                <div style={{ width: 18, height: 18, borderRadius: '50%', border: `2px solid ${form.role === r.value ? 'var(--gold)' : 'var(--border)'}`, background: form.role === r.value ? 'var(--gold)' : 'transparent', flexShrink: 0 }} />
              </div>
            ))}
          </div>

          {error && <div style={{ marginTop: 14, padding: '10px 14px', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 8, fontSize: 13, color: 'var(--red)' }}>⚠️ {error}</div>}
          {success && <div style={{ marginTop: 14, padding: '10px 14px', background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.3)', borderRadius: 8, fontSize: 13, color: 'var(--green)' }}>✅ {success}</div>}

          <button className="btn btn-gold btn-full" onClick={handle} disabled={loading}
            style={{ marginTop: 20, padding: 13, fontSize: 15 }}>
            {loading ? 'Creating account...' : 'Create Account →'}
          </button>

          <div style={{ textAlign: 'center', marginTop: 16, fontSize: 13, color: 'var(--text-dim)' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: 'var(--gold)', textDecoration: 'none', fontWeight: 600 }}>Sign in</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
