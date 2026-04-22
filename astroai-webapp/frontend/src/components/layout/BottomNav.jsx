import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useDispatch } from 'react-redux';
import { logout } from '../../store/slices/authSlice';

// Primary 4 tabs always visible
const PRIMARY_TABS = [
  { icon: '🏠', label: 'Home',      path: '/dashboard' },
  { icon: '🔮', label: 'Horoscope', path: '/horoscope' },
  { icon: '🤖', label: 'AI Chat',   path: '/chat' },
  { icon: '🪐', label: 'Kundli',    path: '/kundli' },
];

// Extra pages shown in the "More" drawer
const MORE_ITEMS = [
  { icon: '💑', label: 'Compatibility', path: '/compatibility' },
  { icon: '📿', label: 'Panchang',      path: '/panchang' },
  { icon: '💎', label: 'Plans',         path: '/plans' },
  { icon: '👤', label: 'Profile',       path: '/profile' },
];

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const isMoreActive = MORE_ITEMS.some(i => location.pathname === i.path);

  const handleNav = (path) => {
    navigate(path);
    setDrawerOpen(false);
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
    setDrawerOpen(false);
  };

  return (
    <>
      {/* More drawer backdrop */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawerOpen(false)}
            style={{
              position: 'fixed', inset: 0, zIndex: 998,
              background: 'rgba(0,0,0,0.5)',
              backdropFilter: 'blur(4px)',
            }}
          />
        )}
      </AnimatePresence>

      {/* More drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ y: 200, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 200, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            style={{
              position: 'fixed', bottom: 64, left: 0, right: 0,
              zIndex: 999,
              background: 'var(--nav-bg)',
              backdropFilter: 'blur(20px)',
              borderTop: '1px solid var(--border)',
              borderRadius: '20px 20px 0 0',
              padding: '16px 16px 8px',
              boxShadow: '0 -8px 32px rgba(0,0,0,0.3)',
            }}
          >
            {/* Handle bar */}
            <div style={{ width: 40, height: 4, borderRadius: 2, background: 'var(--border)', margin: '0 auto 16px' }} />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginBottom: 12 }}>
              {MORE_ITEMS.map(item => {
                const active = location.pathname === item.path;
                return (
                  <motion.button
                    key={item.path}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleNav(item.path)}
                    style={{
                      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
                      padding: '12px 8px', borderRadius: 12,
                      border: `1px solid ${active ? 'var(--purple)' : 'var(--border)'}`,
                      background: active ? 'rgba(123,47,190,0.15)' : 'var(--glass)',
                      cursor: 'pointer',
                    }}
                  >
                    <span style={{ fontSize: 24 }}>{item.icon}</span>
                    <span style={{ fontSize: 11, color: active ? 'var(--purple)' : 'var(--text2)', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 600 }}>
                      {item.label}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Logout */}
            <button
              onClick={handleLogout}
              style={{
                width: '100%', padding: '10px', borderRadius: 10,
                border: '1px solid rgba(255,107,107,0.3)',
                background: 'rgba(255,107,107,0.06)',
                color: '#FF6B6B', cursor: 'pointer',
                fontSize: 13, fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700,
              }}
            >
              🚪 Sign Out
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom tab bar */}
      <motion.nav
        className="bottom-nav"
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 100 }}
        style={{
          position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 1000,
          background: 'var(--nav-bg)', backdropFilter: 'blur(20px)',
          borderTop: '1px solid var(--border)',
          display: 'flex', justifyContent: 'space-around', alignItems: 'center',
          height: '64px', padding: '0 8px',
          boxShadow: '0 -4px 20px rgba(0,0,0,0.2)',
        }}
      >
        {PRIMARY_TABS.map((t, index) => {
          const active = location.pathname === t.path ||
            (t.path === '/chat' && location.pathname.startsWith('/chat'));
          return (
            <motion.button
              key={t.path}
              onClick={() => { setDrawerOpen(false); navigate(t.path); }}
              whileHover={{ scale: 1.1, y: -4 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
                border: 'none', cursor: 'pointer',
                padding: '8px 12px', borderRadius: 12,
                background: active ? 'var(--glass)' : 'transparent',
                transition: 'var(--transition)',
                position: 'relative', overflow: 'hidden',
              }}
            >
              {active && (
                <motion.div
                  layoutId="activeTab"
                  style={{
                    position: 'absolute', top: 0, left: 0, right: 0, height: 2,
                    background: 'linear-gradient(90deg, var(--purple), var(--cyan))',
                    boxShadow: '0 0 10px var(--purple)',
                  }}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
              <motion.span
                animate={active ? { scale: [1, 1.2, 1] } : {}}
                transition={{ duration: 0.3 }}
                style={{ fontSize: 20 }}
              >
                {t.icon}
              </motion.span>
              <span style={{
                fontSize: 10,
                color: active ? 'var(--purple)' : 'var(--text3)',
                fontFamily: 'Space Grotesk, sans-serif', fontWeight: 600,
                textShadow: active ? '0 0 8px var(--purple)' : 'none',
              }}>
                {t.label}
              </span>
            </motion.button>
          );
        })}

        {/* More button */}
        <motion.button
          onClick={() => setDrawerOpen(v => !v)}
          whileHover={{ scale: 1.1, y: -4 }}
          whileTap={{ scale: 0.95 }}
          style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
            border: 'none', cursor: 'pointer',
            padding: '8px 12px', borderRadius: 12,
            background: (drawerOpen || isMoreActive) ? 'var(--glass)' : 'transparent',
            transition: 'var(--transition)',
            position: 'relative', overflow: 'hidden',
          }}
        >
          {(drawerOpen || isMoreActive) && (
            <motion.div
              layoutId="activeTab"
              style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: 2,
                background: 'linear-gradient(90deg, var(--purple), var(--cyan))',
                boxShadow: '0 0 10px var(--purple)',
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            />
          )}
          <motion.span
            animate={{ rotate: drawerOpen ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            style={{ fontSize: 20 }}
          >
            {drawerOpen ? '✕' : '⋯'}
          </motion.span>
          <span style={{
            fontSize: 10,
            color: (drawerOpen || isMoreActive) ? 'var(--purple)' : 'var(--text3)',
            fontFamily: 'Space Grotesk, sans-serif', fontWeight: 600,
          }}>
            More
          </span>
        </motion.button>
      </motion.nav>
    </>
  );
}
