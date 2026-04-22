import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useSelector } from 'react-redux';
import StarfieldCanvas from '../../components/common/StarfieldCanvas';

export default function SplashScreen() {
  const navigate = useNavigate();
  const { token } = useSelector(s => s.auth);

  useEffect(() => {
    if (token) navigate('/dashboard');
  }, [token]);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', background: 'var(--bg)' }}>
      <StarfieldCanvas />
      <div className="scanlines" />

      {/* Orbit rings */}
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '500px', height: '500px', borderRadius: '50%', border: '1px solid var(--border)', animation: 'spin-slow 30s linear infinite', pointerEvents: 'none' }}>
        <div style={{ position: 'absolute', top: '-6px', left: '50%', transform: 'translateX(-50%)', width: '12px', height: '12px', borderRadius: '50%', background: 'var(--gold)', boxShadow: 'var(--glow-gold)' }} />
      </div>
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '350px', height: '350px', borderRadius: '50%', border: '1px solid var(--border)', animation: 'spin-slow 20s linear infinite reverse', pointerEvents: 'none' }}>
        <div style={{ position: 'absolute', top: '-6px', left: '50%', transform: 'translateX(-50%)', width: '10px', height: '10px', borderRadius: '50%', background: 'var(--cyan)', boxShadow: 'var(--glow-cyan)' }} />
      </div>

      <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', padding: '0 24px' }}>
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <div style={{ fontSize: '11px', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, letterSpacing: '4px', textTransform: 'uppercase', color: 'var(--gold)', border: '1px solid var(--border2)', padding: '4px 16px', borderRadius: '20px', display: 'inline-block', marginBottom: '24px', background: 'rgba(255,215,0,0.05)' }}>
            ✦ Vedic AI · Y2K Interface · Custom Model ✦
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 'clamp(56px, 10vw, 112px)', fontWeight: 900, lineHeight: 1, marginBottom: '16px' }}
        >
          <span style={{ color: 'var(--purple)', textShadow: '0 0 30px var(--purple), 0 0 60px rgba(123,47,190,0.5)' }}>ASTRO</span>
          <span style={{ color: 'var(--gold)', textShadow: '0 0 20px var(--gold)' }}>AI</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          style={{ fontSize: '18px', color: 'var(--text2)', maxWidth: '520px', margin: '0 auto 40px', lineHeight: 1.7, fontFamily: 'Space Grotesk, sans-serif' }}
        >
          Ancient Vedic wisdom meets modern artificial intelligence. Your personal cosmic guide — powered by a custom-trained language model.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <button className="btn-primary" onClick={() => navigate('/register')}>
            GET STARTED ✦
          </button>
          <button className="btn-secondary" onClick={() => navigate('/login')}>
            SIGN IN
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          style={{ marginTop: '48px', display: 'flex', gap: '32px', justifyContent: 'center', flexWrap: 'wrap' }}
        >
          {[['9', 'App Screens'], ['12', 'Zodiac Signs'], ['7', 'AI Topics'], ['50K+', 'Training Data']].map(([num, label]) => (
            <div key={label} style={{ textAlign: 'center', padding: '16px 20px', border: '1px solid var(--border)', borderRadius: '12px', background: 'var(--glass)' }}>
              <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '28px', fontWeight: 900, color: 'var(--purple)' }}>{num}</div>
              <div style={{ fontSize: '12px', color: 'var(--text2)', marginTop: '4px', fontFamily: 'Space Grotesk, sans-serif' }}>{label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
