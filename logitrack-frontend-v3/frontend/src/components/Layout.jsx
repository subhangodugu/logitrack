import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { getUser, logout } from '../auth';
import { getUnreadCount } from '../api/api';

const NAV_ADMIN = [
  { path: '/admin/dashboard',     icon: '🏠', label: 'Dashboard' },
  { path: '/admin/cargo',         icon: '📦', label: 'Cargo Management' },
  { path: '/admin/drivers',       icon: '🚛', label: 'Driver Management' },
  { path: '/admin/track',         icon: '🔍', label: 'Cargo Tracking' },
  { path: '/admin/notifications', icon: '🔔', label: 'Notifications' },
];
const NAV_DRIVER = [
  { path: '/driver/dashboard',     icon: '🏠', label: 'Dashboard' },
  { path: '/driver/deliveries',    icon: '📦', label: 'My Deliveries' },
  { path: '/driver/notifications', icon: '🔔', label: 'Notifications' },
];
const NAV_CUSTOMER = [
  { path: '/customer/dashboard', icon: '🏠', label: 'Dashboard' },
  { path: '/customer/track',     icon: '🔍', label: 'Track Cargo' },
  { path: '/customer/my-cargo',  icon: '📦', label: 'My Shipments' },
];

const ROLE_COLOR = { ADMIN: 'var(--gold)', DRIVER: 'var(--blue)', CUSTOMER: 'var(--green)' };
const ROLE_ICON  = { ADMIN: '🏢', DRIVER: '🚛', CUSTOMER: '👤' };

export default function Layout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const user     = getUser();
  const [unread, setUnread] = useState(0);

  const nav = user?.role === 'ADMIN' ? NAV_ADMIN
            : user?.role === 'DRIVER' ? NAV_DRIVER
            : NAV_CUSTOMER;

  useEffect(() => {
    const fetch = () => getUnreadCount().then(r => setUnread(r.data.count)).catch(() => {});
    fetch();
    const t = setInterval(fetch, 8000);
    return () => clearInterval(t);
  }, []);

  const rc = ROLE_COLOR[user?.role] || 'var(--gold)';

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <aside style={{
        width: 240, background: 'var(--bg2)', borderRight: '1px solid var(--border)',
        display: 'flex', flexDirection: 'column', position: 'fixed', height: '100vh', zIndex: 100,
      }}>
        {/* Logo */}
        <div style={{ padding: '22px 20px 16px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 38, height: 38, background: 'var(--gold)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, boxShadow: '0 0 16px rgba(240,180,41,0.3)' }}>🚚</div>
            <div>
              <div style={{ fontFamily: 'Bebas Neue', fontSize: '1.35rem', letterSpacing: 3, color: 'var(--gold)' }}>LOGITRACK</div>
              <div style={{ fontSize: 10, color: 'var(--text-dim)', letterSpacing: 1 }}>LOGISTICS SYSTEM</div>
            </div>
          </div>
        </div>

        {/* User card */}
        <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', background: `${rc}08` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, background: `${rc}20`, border: `2px solid ${rc}50`, flexShrink: 0 }}>
              {ROLE_ICON[user?.role]}
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontWeight: 600, fontSize: 13, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.name}</div>
              <div style={{ fontSize: 10, color: rc, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase' }}>{user?.role}</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: '12px 10px', overflowY: 'auto' }}>
          {nav.map(item => {
            const active = location.pathname === item.path;
            return (
              <div key={item.path} onClick={() => navigate(item.path)}
                style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 8, marginBottom: 3, cursor: 'pointer', background: active ? `${rc}15` : 'transparent', borderLeft: active ? `3px solid ${rc}` : '3px solid transparent', transition: 'all 0.15s' }}
                onMouseEnter={e => { if (!active) e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; }}
                onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent'; }}>
                <span style={{ fontSize: 17 }}>{item.icon}</span>
                <span style={{ fontSize: 13, fontWeight: 500, flex: 1, color: active ? rc : 'var(--text)' }}>{item.label}</span>
                {item.icon === '🔔' && unread > 0 && (
                  <span style={{ background: 'var(--red)', color: '#fff', borderRadius: '50%', width: 18, height: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, fontWeight: 700 }}>{unread}</span>
                )}
              </div>
            );
          })}
        </nav>

        {/* Logout */}
        <div style={{ padding: '12px 10px', borderTop: '1px solid var(--border)' }}>
          <button onClick={() => { logout(); navigate('/login'); }}
            className="btn btn-ghost"
            style={{ width: '100%', justifyContent: 'center', fontSize: 13, color: 'var(--red)', borderColor: 'rgba(239,68,68,0.25)' }}>
            ⬅️ &nbsp;Logout
          </button>
        </div>
      </aside>

      <main style={{ marginLeft: 240, flex: 1, padding: '32px 36px', minHeight: '100vh' }}>
        <div className="page-enter">{children}</div>
      </main>
    </div>
  );
}
