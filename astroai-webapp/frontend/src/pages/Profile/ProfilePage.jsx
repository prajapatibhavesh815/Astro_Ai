import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { logout } from '../../store/slices/authSlice';
import RevealOnScroll from '../../components/common/RevealOnScroll';
import { toggleTheme } from '../../store/slices/themeSlice';
import api from '../../utils/api';

const SIGN_EMOJIS = { Aries:'♈',Taurus:'♉',Gemini:'♊',Cancer:'♋',Leo:'♌',Virgo:'♍',Libra:'♎',Scorpio:'♏',Sagittarius:'♐',Capricorn:'♑',Aquarius:'♒',Pisces:'♓' };

export default function ProfilePage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector(s => s.auth);
  const { data: kundli } = useSelector(s => s.kundli);
  const { mode } = useSelector(s => s.theme);
  const [transactions, setTransactions] = useState([]);

  const sign = kundli?.sunSign || 'Aries';
  const isPremium = user?.subscription?.plan !== 'free';

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      const { data } = await api.get('/payment/transactions');
      setTransactions(data.transactions.slice(0, 5)); // Show last 5
    } catch (err) {
      console.error('Failed to fetch transactions:', err);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '24px 16px' }}>
      <RevealOnScroll>
        {/* Profile header */}
        <div className="glass-card" style={{ textAlign: 'center', marginBottom: '16px' }}>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            style={{ width: '72px', height: '72px', borderRadius: '50%', border: '2px solid var(--purple)', background: 'rgba(123,47,190,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '36px', margin: '0 auto 12px', boxShadow: 'var(--glow)' }}
          >
            {SIGN_EMOJIS[sign] || '✦'}
          </motion.div>
          <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '20px', fontWeight: 700, color: 'var(--text)', marginBottom: '4px' }}>{user?.name}</div>
          <div style={{ fontSize: '13px', color: 'var(--text2)', fontFamily: 'Space Grotesk, sans-serif' }}>
            {kundli?.sunSign} Sun · {kundli?.moonSign} Moon · {kundli?.risingSign} Rising
          </div>
          {user?.email && <div style={{ fontSize: '12px', color: 'var(--text3)', marginTop: '4px' }}>{user.email}</div>}
        </div>
      </RevealOnScroll>

      {/* Subscription */}
      <RevealOnScroll delay={0.1}>
        <div style={{ background: isPremium ? 'rgba(123,47,190,0.1)' : 'rgba(255,215,0,0.06)', border: `1px solid ${isPremium ? 'var(--purple)' : 'rgba(255,215,0,0.2)'}`, borderRadius: '12px', padding: '16px', marginBottom: '16px', textAlign: 'center' }}>
          <div style={{ fontSize: '13px', fontWeight: 700, color: isPremium ? 'var(--purple)' : 'var(--gold)', fontFamily: 'Space Grotesk, sans-serif' }}>
            {isPremium ? '✦ PREMIUM PLAN' : '✦ FREE PLAN'}
          </div>
          {!isPremium && (
            <>
              <div style={{ fontSize: '12px', color: 'var(--text2)', marginTop: '4px', fontFamily: 'Space Grotesk, sans-serif' }}>5 AI messages/day · 1 Kundli</div>
              <button className="btn-primary" style={{ marginTop: '12px', fontSize: '12px', padding: '8px 20px' }} onClick={() => navigate('/plans')}>
                UPGRADE TO PREMIUM
              </button>
            </>
          )}
          {isPremium && (
            <div style={{ fontSize: '12px', color: 'var(--text2)', marginTop: '4px', fontFamily: 'Space Grotesk, sans-serif' }}>
              Valid till: {user?.subscription?.validTill ? new Date(user.subscription.validTill).toLocaleDateString() : 'Lifetime'}
            </div>
          )}
        </div>
      </RevealOnScroll>

      {/* Credits Display */}
      <RevealOnScroll delay={0.15}>
        <div className="glass-card" style={{ marginBottom: '16px', textAlign: 'center', background: 'linear-gradient(135deg, rgba(255,215,0,0.1), rgba(123,47,190,0.05))' }}>
          <div style={{ fontSize: '11px', color: 'var(--text3)', fontFamily: 'Space Grotesk, sans-serif', letterSpacing: '2px', marginBottom: '8px' }}>YOUR CREDITS</div>
          <div style={{ fontSize: '48px', fontFamily: 'Orbitron, sans-serif', fontWeight: 900, color: 'var(--gold)', textShadow: '0 0 20px var(--gold)', marginBottom: '8px' }}>
            {user?.credits || 0}
          </div>
          <button 
            className="btn-primary" 
            style={{ fontSize: '12px', padding: '8px 20px' }}
            onClick={() => navigate('/plans')}
          >
            💎 BUY MORE CREDITS
          </button>
        </div>
      </RevealOnScroll>

      {/* Birth details */}
      {kundli && (
        <RevealOnScroll delay={0.2}>
          <div className="glass-card" style={{ marginBottom: '16px' }}>
            <div style={{ fontSize: '11px', color: 'var(--text3)', fontFamily: 'Space Grotesk, sans-serif', letterSpacing: '2px', marginBottom: '12px' }}>BIRTH DETAILS</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              {[
                ['Lagna', kundli.lagna?.signName],
                ['Current Dasha', kundli.currentDasha?.lord],
                ['Sun Sign', kundli.sunSign],
                ['Moon Sign', kundli.moonSign],
              ].map(([label, val]) => (
                <div key={label} style={{ padding: '10px', background: 'var(--glass)', borderRadius: '8px', border: '1px solid var(--border)' }}>
                  <div style={{ fontSize: '10px', color: 'var(--text3)', fontFamily: 'Space Grotesk, sans-serif' }}>{label}</div>
                  <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text)', fontFamily: 'Space Grotesk, sans-serif', marginTop: '2px' }}>{val || '—'}</div>
                </div>
              ))}
            </div>
          </div>
        </RevealOnScroll>
      )}

      {/* Settings */}
      <RevealOnScroll delay={0.3}>
        <div className="glass-card" style={{ marginBottom: '16px' }}>
          <div style={{ fontSize: '11px', color: 'var(--text3)', fontFamily: 'Space Grotesk, sans-serif', letterSpacing: '2px', marginBottom: '12px' }}>SETTINGS</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
            <span style={{ fontSize: '14px', color: 'var(--text)', fontFamily: 'Space Grotesk, sans-serif' }}>Theme</span>
            <button onClick={() => dispatch(toggleTheme())} style={{ padding: '6px 16px', borderRadius: '20px', border: '1px solid var(--border)', background: 'var(--glass)', color: 'var(--text)', cursor: 'pointer', fontSize: '13px', fontFamily: 'Space Grotesk, sans-serif' }}>
              {mode === 'dark' ? '🌙 Dark' : '☀️ Light'}
            </button>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0' }}>
            <span style={{ fontSize: '14px', color: 'var(--text)', fontFamily: 'Space Grotesk, sans-serif' }}>Language</span>
            <span style={{ fontSize: '13px', color: 'var(--text2)', fontFamily: 'Space Grotesk, sans-serif' }}>{user?.language === 'hi' ? 'हिन्दी' : user?.language === 'gu' ? 'ગુજરાતી' : 'English'}</span>
          </div>
        </div>
      </RevealOnScroll>

      {/* Recent Transactions */}
      {transactions.length > 0 && (
        <RevealOnScroll delay={0.4}>
          <div className="glass-card" style={{ marginBottom: '16px' }}>
            <div style={{ fontSize: '11px', color: 'var(--text3)', fontFamily: 'Space Grotesk, sans-serif', letterSpacing: '2px', marginBottom: '12px' }}>RECENT TRANSACTIONS</div>
            {transactions.map((txn, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: i < transactions.length - 1 ? '1px solid var(--border)' : 'none' }}>
                <div>
                  <div style={{ fontSize: '13px', color: 'var(--text)', fontFamily: 'Space Grotesk, sans-serif', marginBottom: '2px' }}>
                    {txn.description}
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--text3)' }}>
                    {new Date(txn.date).toLocaleDateString()}
                  </div>
                </div>
                <div style={{ 
                  fontSize: '14px', 
                  fontWeight: 700, 
                  color: txn.type === 'credit' || txn.type === 'purchase' ? 'var(--green)' : '#FF6B6B',
                  fontFamily: 'Space Grotesk, sans-serif' 
                }}>
                  {txn.type === 'credit' ? '+' : txn.type === 'debit' ? '-' : ''}{Math.abs(txn.amount)}
                  {txn.type === 'credit' || txn.type === 'debit' ? ' ✦' : ''}
                </div>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      )}

      {/* Logout */}
      <button
        onClick={() => { dispatch(logout()); navigate('/'); }}
        style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid rgba(255,107,107,0.3)', background: 'rgba(255,107,107,0.05)', color: '#FF6B6B', cursor: 'pointer', fontSize: '14px', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, transition: 'var(--transition)' }}
      >
        Sign Out
      </button>
    </div>
  );
}
