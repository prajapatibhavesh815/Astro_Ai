import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useTheme } from '../../contexts/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';
import { logout } from '../../store/slices/authSlice';

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { user, token } = useSelector(s => s.auth);
  const [activeSection, setActiveSection] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const mobileMenuRef = useRef(null);
  const userMenuRef = useRef(null);

  const isLandingPage = location.pathname === '/';
  const isAuthenticated = !!token;

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    if (!isLandingPage) {
      navigate('/');
      setTimeout(() => {
        const element = document.querySelector(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.querySelector(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setMobileMenuOpen(false);
  };

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target) && !event.target.closest('.mobile-menu-btn')) {
        setMobileMenuOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target) && !event.target.closest('.user-avatar-btn')) {
        setUserMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setUserMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section[id]');
      let current = '';
      
      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 200) {
          current = section.getAttribute('id');
        }
      });
      
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Features', id: '#features' },
    { label: 'Screens', id: '#screens' },
    { label: 'Design', id: '#design' },
    { label: 'AI Model', id: '#model' },
    { label: 'Tech Stack', id: '#techstack' },
    { label: 'Components', id: '#components' },
  ];

  const appNavLinks = [
    { label: '🏠 Home',        path: '/dashboard' },
    { label: '🔮 Horoscope',   path: '/horoscope' },
    { label: '🪐 Kundli',      path: '/kundli' },
    { label: '🤖 AI Chat',     path: '/chat' },
    { label: '💑 Compat.',     path: '/compatibility' },
    { label: '📿 Panchang',    path: '/panchang' },
    { label: '💎 Plans',       path: '/plans' },
  ];

  const userMenuItems = [
    { label: '👤 Profile',  path: '/profile' },
    { label: '💎 Plans',    path: '/plans' },
    { label: '🚪 Logout',   action: 'logout' },
  ];

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <>
      <motion.nav
        className="top-nav"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        style={{
          background: scrolled ? 'var(--nav-bg)' : 'rgba(10,0,20,0.7)',
          boxShadow: scrolled ? '0 4px 20px rgba(0,0,0,0.3)' : 'none',
        }}
      >
        <div className="nav-logo" onClick={() => navigate(isAuthenticated ? '/dashboard' : '/')} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            style={{ fontSize: '24px' }}
          >
            ✦
          </motion.span>
          ASTRO<span>AI</span>
        </div>
        
        {/* Desktop Menu */}
        <div className="nav-links">
          {isLandingPage && !isAuthenticated && navLinks.map((link) => (
            <div
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className={`nav-link ${activeSection === link.id.slice(1) ? 'active' : ''}`}
            >
              {link.label}
            </div>
          ))}

          {isAuthenticated && !isLandingPage && appNavLinks.map((link) => (
            <div
              key={link.path}
              onClick={() => navigate(link.path)}
              className={`nav-link ${location.pathname === link.path || (link.path === '/chat' && location.pathname.startsWith('/chat')) ? 'active' : ''}`}
            >
              {link.label}
            </div>
          ))}
          
          {/* Auth Section */}
          {!isAuthenticated ? (
            <button 
              onClick={() => navigate('/login')} 
              className="btn-primary"
              style={{ 
                fontSize: '12px', 
                padding: '8px 20px',
                marginLeft: '8px'
              }}
            >
              LOGIN
            </button>
          ) : (
            <div style={{ position: 'relative', marginLeft: '12px' }}>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="user-avatar-btn"
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--purple), var(--cyan))',
                  border: '2px solid var(--border)',
                  color: '#fff',
                  cursor: 'pointer',
                  fontFamily: 'Orbitron, sans-serif',
                  fontWeight: 700,
                  fontSize: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: userMenuOpen ? 'var(--glow)' : 'none',
                  transition: 'var(--transition)',
                }}
              >
                {user?.name?.charAt(0).toUpperCase() || '✦'}
              </motion.button>

              <AnimatePresence>
                {userMenuOpen && (
                  <motion.div
                    ref={userMenuRef}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    style={{
                      position: 'absolute',
                      top: '48px',
                      right: 0,
                      background: 'var(--card-bg)',
                      backdropFilter: 'blur(20px)',
                      border: '1px solid var(--border)',
                      borderRadius: '12px',
                      padding: '8px',
                      minWidth: '180px',
                      boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
                      zIndex: 1001,
                    }}
                  >
                    <div style={{ padding: '12px', borderBottom: '1px solid var(--border)', marginBottom: '8px' }}>
                      <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text)', fontFamily: 'Space Grotesk, sans-serif' }}>
                        {user?.name || 'User'}
                      </div>
                      <div style={{ fontSize: '11px', color: 'var(--text3)', marginTop: '2px' }}>
                        {user?.email || ''}
                      </div>
                    </div>
                    {userMenuItems.map((item) => (
                      <div
                        key={item.label}
                        onClick={() => {
                          if (item.action === 'logout') {
                            handleLogout();
                          } else {
                            navigate(item.path);
                          }
                          setUserMenuOpen(false);
                        }}
                        style={{
                          padding: '10px 12px',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          fontSize: '13px',
                          color: 'var(--text2)',
                          fontFamily: 'Space Grotesk, sans-serif',
                          transition: 'var(--transition)',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = 'var(--glass)';
                          e.currentTarget.style.color = 'var(--purple)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = 'transparent';
                          e.currentTarget.style.color = 'var(--text2)';
                        }}
                      >
                        {item.label}
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* Mobile Menu Toggle & Theme Button */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleTheme}
            className="theme-btn"
            id="themeToggle"
          >
            {theme === 'dark' ? '🌙' : '☀️'}
          </motion.button>
          
          {isAuthenticated && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              className="user-avatar-btn mobile-avatar"
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--purple), var(--cyan))',
                border: '2px solid var(--border)',
                color: '#fff',
                cursor: 'pointer',
                fontFamily: 'Orbitron, sans-serif',
                fontWeight: 700,
                fontSize: '14px',
                display: 'none',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {user?.name?.charAt(0).toUpperCase() || '✦'}
            </motion.button>
          )}
          
          {/* Hamburger Menu Button - Mobile Only */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="mobile-menu-btn"
            style={{
              display: 'none',
              background: mobileMenuOpen ? 'var(--glass)' : 'none',
              border: '1px solid var(--border)',
              color: 'var(--text)',
              padding: '8px 12px',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '20px',
              transition: 'var(--transition)',
              lineHeight: 1,
            }}
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            ref={mobileMenuRef}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mobile-menu"
            style={{
              position: 'fixed',
              top: '64px',
              left: 0,
              right: 0,
              background: 'var(--nav-bg)',
              backdropFilter: 'blur(20px)',
              borderBottom: '1px solid var(--border)',
              padding: '16px 24px',
              zIndex: 999,
              display: 'none',
              flexDirection: 'column',
              gap: '8px',
              boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
              overflow: 'hidden',
            }}
          >
            {isLandingPage && !isAuthenticated && navLinks.map((link) => (
              <div
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`nav-link ${activeSection === link.id.slice(1) ? 'active' : ''}`}
                style={{ width: '100%', textAlign: 'center' }}
              >
                {link.label}
              </div>
            ))}

            {isAuthenticated && appNavLinks.map((link) => (
              <div
                key={link.path}
                onClick={() => {
                  navigate(link.path);
                  setMobileMenuOpen(false);
                }}
                className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
                style={{ width: '100%', textAlign: 'center' }}
              >
                {link.label}
              </div>
            ))}
            
            {/* Login/Logout Button - Mobile */}
            {!isAuthenticated ? (
              <button 
                onClick={() => {
                  navigate('/login');
                  setMobileMenuOpen(false);
                }} 
                className="btn-primary"
                style={{ 
                  width: '100%',
                  fontSize: '12px', 
                  padding: '10px 20px',
                  marginTop: '8px'
                }}
              >
                LOGIN
              </button>
            ) : (
              <button 
                onClick={handleLogout}
                className="btn-secondary"
                style={{ 
                  width: '100%',
                  fontSize: '12px', 
                  padding: '10px 20px',
                  marginTop: '8px'
                }}
              >
                🚪 LOGOUT
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile User Menu */}
      <AnimatePresence>
        {userMenuOpen && isAuthenticated && (
          <motion.div
            ref={userMenuRef}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mobile-user-menu"
            style={{
              position: 'fixed',
              top: '64px',
              right: '16px',
              background: 'var(--card-bg)',
              backdropFilter: 'blur(20px)',
              border: '1px solid var(--border)',
              borderRadius: '12px',
              padding: '8px',
              minWidth: '180px',
              boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
              zIndex: 1001,
              display: 'none',
            }}
          >
            <div style={{ padding: '12px', borderBottom: '1px solid var(--border)', marginBottom: '8px' }}>
              <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text)', fontFamily: 'Space Grotesk, sans-serif' }}>
                {user?.name || 'User'}
              </div>
              <div style={{ fontSize: '11px', color: 'var(--text3)', marginTop: '2px' }}>
                {user?.email || ''}
              </div>
            </div>
            {userMenuItems.map((item) => (
              <div
                key={item.label}
                onClick={() => {
                  if (item.action === 'logout') {
                    handleLogout();
                  } else {
                    navigate(item.path);
                  }
                  setUserMenuOpen(false);
                }}
                style={{
                  padding: '10px 12px',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '13px',
                  color: 'var(--text2)',
                  fontFamily: 'Space Grotesk, sans-serif',
                  transition: 'var(--transition)',
                }}
              >
                {item.label}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
