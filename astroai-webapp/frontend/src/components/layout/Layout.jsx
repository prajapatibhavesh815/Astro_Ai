import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import BottomNav from './BottomNav';

export default function Layout() {
  const location = useLocation();
  const isLandingPage = location.pathname === '/';

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <Navbar />
      <main style={{ paddingTop: '64px', paddingBottom: isLandingPage ? '0' : '72px' }}>
        <Outlet />
      </main>
      {!isLandingPage && <BottomNav />}
    </div>
  );
}
