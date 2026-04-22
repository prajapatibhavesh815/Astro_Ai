import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { ThemeProvider } from './contexts/ThemeContext';
import Layout from './components/layout/Layout';
import { fetchMe } from './store/slices/authSlice';
import { fetchHoroscope } from './store/slices/horoscopeSlice';

import LandingPage from './pages/Landing/LandingPage';
import SplashScreen from './pages/Onboarding/SplashScreen';
import RegisterForm from './pages/Onboarding/RegisterForm';
import LoginPage from './pages/Onboarding/LoginPage';
import Dashboard from './pages/Dashboard/Dashboard';
import KundliPage from './pages/Kundli/KundliPage';
import HoroscopePage from './pages/Horoscope/HoroscopePage';
import ChatPage from './pages/Chat/ChatPage';
import CompatibilityPage from './pages/Compatibility/CompatibilityPage';
import PanchangPage from './pages/Panchang/PanchangPage';
import ProfilePage from './pages/Profile/ProfilePage';
import PlansPage from './pages/Plans/PlansPage';

const ProtectedRoute = ({ children }) => {
  const { token } = useSelector(s => s.auth);
  return token ? children : <Navigate to="/login" replace />;
};

// Redirect logged-in users away from landing page to dashboard
const HomeRoute = () => {
  const { token } = useSelector(s => s.auth);
  return token ? <Navigate to="/dashboard" replace /> : <LandingPage />;
};

export default function App() {
  const dispatch = useDispatch();
  const { token, user } = useSelector(s => s.auth);

  // Re-hydrate user on every page load/refresh
  useEffect(() => {
    if (token) dispatch(fetchMe());
  }, [token]);

  // Auto-fetch horoscope whenever we know the user's sign
  useEffect(() => {
    if (user?.sunSign) {
      const lang = user.language === 'hi' ? 'hi' : user.language === 'gu' ? 'gu' : 'en';
      dispatch(fetchHoroscope({ sign: user.sunSign, period: 'daily', lang }));
    }
  }, [user?.sunSign, user?.language]);

  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          {/* Public auth routes — no layout */}
          <Route path="/splash"   element={<SplashScreen />} />
          <Route path="/register" element={<RegisterForm />} />
          <Route path="/login"    element={<LoginPage />} />

          {/* All app routes — with Layout (navbar + bottom nav) */}
          <Route element={<Layout />}>
            {/* Landing: redirect to dashboard if already logged in */}
            <Route path="/" element={<HomeRoute />} />

            {/* Protected — require login */}
            <Route path="/dashboard"    element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/kundli"       element={<ProtectedRoute><KundliPage /></ProtectedRoute>} />
            <Route path="/chat"         element={<ProtectedRoute><ChatPage /></ProtectedRoute>} />
            <Route path="/chat/:topic"  element={<ProtectedRoute><ChatPage /></ProtectedRoute>} />
            <Route path="/profile"      element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
            <Route path="/plans"        element={<ProtectedRoute><PlansPage /></ProtectedRoute>} />
            <Route path="/compatibility" element={<ProtectedRoute><CompatibilityPage /></ProtectedRoute>} />
            <Route path="/panchang"     element={<ProtectedRoute><PanchangPage /></ProtectedRoute>} />
            <Route path="/horoscope"    element={<ProtectedRoute><HoroscopePage /></ProtectedRoute>} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
      <ToastContainer theme="dark" position="top-right" />
    </ThemeProvider>
  );
}
