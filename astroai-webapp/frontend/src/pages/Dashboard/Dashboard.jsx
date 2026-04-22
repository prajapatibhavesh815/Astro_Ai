import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { fetchMyKundli } from '../../store/slices/kundliSlice';
import { selectHoroscope, selectHoroscopeLoading, selectHoroscopeError } from '../../store/slices/horoscopeSlice';
import RevealOnScroll from '../../components/common/RevealOnScroll';

const SIGN_EMOJIS = { Aries:'♈',Taurus:'♉',Gemini:'♊',Cancer:'♋',Leo:'♌',Virgo:'♍',Libra:'♎',Scorpio:'♏',Sagittarius:'♐',Capricorn:'♑',Aquarius:'♒',Pisces:'♓' };

const FEATURES = [
  { icon: '🪐', label: 'Kundli', path: '/kundli', color: 'var(--purple)' },
  { icon: '🔮', label: 'Horoscope', path: '/horoscope', color: 'var(--cyan)' },
  { icon: '❤️', label: 'Love', path: '/chat/love', color: 'var(--pink)' },
  { icon: '💼', label: 'Career', path: '/chat/career', color: 'var(--gold)' },
  { icon: '📚', label: 'Education', path: '/chat/education', color: 'var(--green)' },
  { icon: '💑', label: 'Compat.', path: '/compatibility', color: 'var(--pink)' },
  { icon: '📿', label: 'Panchang', path: '/panchang', color: 'var(--cyan)' },
  { icon: '💎', label: 'Remedies', path: '/chat/remedies', color: 'var(--gold)' },
  { icon: '🤖', label: 'AI Chat', path: '/chat', color: 'var(--purple)' },
];

const MARQUEE_ITEMS = [
  '♈ Aries — Mercury enters your 7th house — powerful day for new connections',
  '♉ Taurus — Venus blesses your finances — excellent week for investments',
  '♊ Gemini — Moon amplifies your communication gifts today',
  '♋ Cancer — Jupiter\'s benevolent gaze brings unexpected opportunities',
  '♌ Leo — Sun trines your natal Sun — vitality is at its peak',
  '♍ Virgo — Saturn rewards your recent hard work — recognition incoming',
];

export default function Dashboard() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector(s => s.auth);
  const { data: kundli } = useSelector(s => s.kundli);
  const horoscope = useSelector(selectHoroscope);
  const horoscopeLoading = useSelector(selectHoroscopeLoading);
  const horoscopeError = useSelector(selectHoroscopeError);

  useEffect(() => { dispatch(fetchMyKundli()); }, []);

  const sign = kundli?.risingSign || kundli?.sunSign || 'Aries';
  const signEmoji = SIGN_EMOJIS[sign] || '✦';

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '24px 16px' }}>
      {/* Hero card */}
      <RevealOnScroll>
        <div className="glass-card" style={{ textAlign: 'center', marginBottom: '24px', background: 'linear-gradient(135deg, rgba(123,47,190,0.15), rgba(0,212,255,0.05))' }}>
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }} style={{ fontSize: '56px', display: 'inline-block', marginBottom: '8px' }}>
            {signEmoji}
          </motion.div>
          <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '18px', fontWeight: 700, color: 'var(--text)', marginBottom: '4px' }}>
            {user?.name || 'Cosmic Traveler'} · {sign} Rising
          </div>
          {kundli?.currentDasha && (
            <div style={{ fontSize: '13px', color: 'var(--cyan)' }}>
              {kundli.currentDasha.lord} Mahadasha · {kundli.currentDasha.end?.split('-')[0]}
            </div>
          )}
          
          {/* Credits Display */}
          <div style={{ marginTop: '16px', padding: '12px', background: 'rgba(255,215,0,0.08)', borderRadius: '10px', border: '1px solid rgba(255,215,0,0.25)' }}>
            <div style={{ fontSize: '10px', letterSpacing: '2px', color: 'var(--text3)', fontFamily: 'Space Grotesk, sans-serif', marginBottom: '6px' }}>
              YOUR CREDITS
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              <motion.span
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                style={{ fontSize: '22px' }}
              >
                💎
              </motion.span>
              <span style={{ fontSize: '32px', fontFamily: 'Orbitron, sans-serif', fontWeight: 900, color: 'var(--gold)', textShadow: '0 0 12px rgba(255,215,0,0.6)', lineHeight: 1 }}>
                {user?.credits ?? '—'}
              </span>
              <span style={{ fontSize: '13px', color: 'var(--text3)', fontFamily: 'Space Grotesk, sans-serif' }}>credits</span>
            </div>
            <button
              onClick={() => navigate('/plans')}
              style={{
                marginTop: '10px',
                padding: '5px 16px',
                borderRadius: '20px',
                border: '1px solid rgba(255,215,0,0.4)',
                background: 'rgba(255,215,0,0.08)',
                color: 'var(--gold)',
                cursor: 'pointer',
                fontSize: '11px',
                fontFamily: 'Space Grotesk, sans-serif',
                fontWeight: 700,
                letterSpacing: '1px',
                transition: 'var(--transition)',
              }}
            >
              + BUY MORE CREDITS
            </button>
          </div>
          
          <div style={{ fontSize: '13px', color: 'var(--text2)', marginTop: '12px', fontFamily: 'Space Grotesk, sans-serif' }}>
            The stars align in your favor today. Trust your intuition. ✦
          </div>
        </div>
      </RevealOnScroll>

      {/* Marquee */}
      <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: '12px', padding: '10px 0', overflow: 'hidden', marginBottom: '24px' }}>
        <div style={{ display: 'inline-block', animation: 'marquee 25s linear infinite', whiteSpace: 'nowrap' }}>
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} style={{ fontSize: '12px', color: 'var(--text2)', padding: '0 32px', fontFamily: 'Space Grotesk, sans-serif' }}>
              <span style={{ color: 'var(--gold)' }}>✦</span> {item}
            </span>
          ))}
        </div>
      </div>

      {/* Today's Horoscope snippet */}
      {(horoscopeLoading || horoscope || horoscopeError) && (
        <RevealOnScroll>
          <div
            className="glass-card"
            style={{
              marginBottom: '24px',
              cursor: horoscope ? 'pointer' : 'default',
              borderColor: horoscopeError
                ? 'rgba(255,107,107,0.3)'
                : horoscope?.colorHex
                  ? `${horoscope.colorHex}55`
                  : 'var(--border)',
              minHeight: 80,
            }}
            onClick={() => horoscope && navigate('/horoscope')}
          >
            {/* Loading skeleton */}
            {horoscopeLoading && !horoscope && !horoscopeError && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                  <div style={{ height: 10, width: 160, borderRadius: 4, background: 'var(--bg3)', animation: 'pulse 1.5s ease-in-out infinite' }} />
                  <div style={{ height: 10, width: 60, borderRadius: 4, background: 'var(--bg3)', animation: 'pulse 1.5s ease-in-out infinite' }} />
                </div>
                {[140, 200, 120].map((w, i) => (
                  <div key={i} style={{ height: 10, width: w, borderRadius: 4, background: 'var(--bg3)', marginBottom: 8, animation: 'pulse 1.5s ease-in-out infinite', animationDelay: `${i * 0.15}s` }} />
                ))}
              </div>
            )}

            {/* Error state */}
            {horoscopeError && !horoscope && (
              <div style={{ textAlign: 'center', padding: '8px 0' }}>
                <div style={{ fontSize: 24, marginBottom: 8 }}>🌌</div>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#FF6B6B', fontFamily: 'Space Grotesk, sans-serif', marginBottom: 4 }}>
                  Horoscope Unavailable
                </div>
                <div style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'Space Grotesk, sans-serif' }}>
                  The stars are temporarily out of reach. Please try again later.
                </div>
              </div>
            )}

            {/* Loaded data */}
            {horoscope && (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                  <div style={{ fontSize: 11, letterSpacing: 2, color: 'var(--cyan)', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700 }}>
                    TODAY'S HOROSCOPE · {(user?.sunSign || '').toUpperCase()}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'Space Grotesk, sans-serif' }}>
                    {horoscope.date}
                  </div>
                </div>
                {horoscope.mood && (
                  <div style={{ fontSize: 12, color: 'var(--purple)', fontFamily: 'Space Grotesk, sans-serif', marginBottom: 6, fontWeight: 600 }}>
                    🌙 {horoscope.mood}
                  </div>
                )}
                <p style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.7, fontFamily: 'Space Grotesk, sans-serif', marginBottom: 12 }}>
                  {horoscope.horoscope?.general?.slice(0, 160)}…
                </p>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 10 }}>
                  {horoscope.luckyNumber != null && (
                    <span style={{ fontSize: 12, color: 'var(--gold)', fontFamily: 'Space Grotesk, sans-serif' }}>
                      🔢 Lucky: <strong>{horoscope.luckyNumber}</strong>
                    </span>
                  )}
                  {horoscope.luckyTime && (
                    <span style={{ fontSize: 12, color: 'var(--green)', fontFamily: 'Space Grotesk, sans-serif' }}>
                      ⏰ {horoscope.luckyTime}
                    </span>
                  )}
                  {horoscope.color && (
                    <span style={{ fontSize: 12, color: horoscope.colorHex || 'var(--text2)', fontFamily: 'Space Grotesk, sans-serif' }}>
                      🎨 {horoscope.color}
                    </span>
                  )}
                  {horoscope.compatibility?.length > 0 && (
                    <span style={{ fontSize: 12, color: 'var(--pink)', fontFamily: 'Space Grotesk, sans-serif' }}>
                      💑 {horoscope.compatibility.join(', ')}
                    </span>
                  )}
                </div>
                <div style={{ fontSize: 11, color: 'var(--purple)', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700 }}>
                  View full reading →
                </div>
              </>
            )}
          </div>
        </RevealOnScroll>
      )}

      {/* Feature grid */}
      <RevealOnScroll delay={0.1}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '24px' }}>
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.label}
              whileHover={{ scale: 1.05, y: -4 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate(f.path)}
              style={{ background: 'var(--card-bg)', border: '1px solid var(--border)', borderRadius: '16px', padding: '20px 12px', textAlign: 'center', cursor: 'pointer', transition: 'var(--transition)' }}
            >
              <div style={{ fontSize: '28px', marginBottom: '8px' }}>{f.icon}</div>
              <div style={{ fontSize: '12px', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, color: 'var(--text2)' }}>{f.label}</div>
            </motion.div>
          ))}
        </div>
      </RevealOnScroll>

      {/* Cosmic energy bars — real data from horoscope API */}
      <RevealOnScroll delay={0.2}>
        <div className="glass-card" style={{ marginBottom: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <div style={{ fontSize: '11px', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, letterSpacing: '3px', color: 'var(--cyan)' }}>
              TODAY'S COSMIC ENERGY
            </div>
            {horoscope && (
              <div style={{ fontSize: '10px', color: 'var(--text3)', fontFamily: 'Space Grotesk, sans-serif' }}>
                {(user?.sunSign || '').toUpperCase()} · {horoscope.date}
              </div>
            )}
          </div>

          {/* Skeleton while loading */}
          {horoscopeLoading && !horoscope && !horoscopeError && (
            <div>
              {[1, 2, 3, 4].map(i => (
                <div key={i} style={{ marginBottom: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <div style={{ height: 10, width: 60, borderRadius: 4, background: 'var(--bg3)', animation: 'pulse 1.5s ease-in-out infinite' }} />
                    <div style={{ height: 10, width: 36, borderRadius: 4, background: 'var(--bg3)', animation: 'pulse 1.5s ease-in-out infinite' }} />
                  </div>
                  <div style={{ height: 8, borderRadius: 4, background: 'var(--bg3)', animation: 'pulse 1.5s ease-in-out infinite' }} />
                </div>
              ))}
            </div>
          )}

          {/* Error state for cosmic energy */}
          {horoscopeError && !horoscope && (
            <div style={{ textAlign: 'center', padding: '12px 0', color: 'var(--text3)', fontFamily: 'Space Grotesk, sans-serif', fontSize: 12 }}>
              🌌 Energy data unavailable — check back soon
            </div>
          )}

          {/* Real data */}
          {(() => {
            // Map API scores (1-5) → percentage (20-100)
            const score = horoscope?.horoscopeScore;
            const bars = [
              {
                label: 'Love',
                pct: score?.romance != null ? score.romance * 20 : null,
                text: horoscope?.horoscope?.romance,
                color: 'var(--pink)', color2: '#FF69B4',
              },
              {
                label: 'Career',
                pct: score?.career != null ? score.career * 20 : null,
                text: horoscope?.horoscope?.career,
                color: 'var(--gold)', color2: 'var(--orange)',
              },
              {
                label: 'Health',
                pct: score?.health != null ? score.health * 20 : null,
                text: horoscope?.horoscope?.health,
                color: 'var(--green)', color2: '#00CCAA',
              },
              {
                label: 'Finance',
                pct: score?.finance != null ? score.finance * 20 : null,
                text: horoscope?.horoscope?.finance,
                color: 'var(--cyan)', color2: '#0099CC',
              },
            ];

            // If no horoscope yet and not loading, show placeholder bars
            const ready = horoscope != null;

            return bars.map(({ label, pct, text, color, color2 }) => {
              const displayPct = pct ?? 0;
              return (
                <div key={label} style={{ marginBottom: '14px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '4px', fontFamily: 'Space Grotesk, sans-serif' }}>
                    <span style={{ color: 'var(--text2)' }}>{label}</span>
                    <span style={{ color, fontWeight: 700 }}>
                      {ready ? `${displayPct}%` : '—'}
                    </span>
                  </div>
                  <div className="progress-bar">
                    <motion.div
                      className="progress-fill"
                      initial={{ width: 0 }}
                      animate={{ width: ready ? `${displayPct}%` : '0%' }}
                      transition={{ duration: 1.4, delay: 0.2, ease: 'easeOut' }}
                      style={{ background: `linear-gradient(90deg, ${color}, ${color2})` }}
                    />
                  </div>
                  {/* Show short prediction text under each bar */}
                  {ready && text && (
                    <div style={{ fontSize: '11px', color: 'var(--text3)', fontFamily: 'Space Grotesk, sans-serif', marginTop: 3, lineHeight: 1.5 }}>
                      {text.slice(0, 90)}{text.length > 90 ? '…' : ''}
                    </div>
                  )}
                </div>
              );
            });
          })()}
        </div>
      </RevealOnScroll>

      {/* Quick AI chat */}
      <RevealOnScroll delay={0.3}>
        <div className="glass-card">
          <div style={{ fontSize: '11px', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, letterSpacing: '3px', color: 'var(--cyan)', marginBottom: '12px' }}>ASK THE STARS</div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {['Love & Relationships', 'Career Guidance', 'Health Insights', 'Financial Advice', 'Remedies'].map(topic => (
              <button
                key={topic}
                onClick={() => navigate(`/chat/${topic.split(' ')[0].toLowerCase()}`)}
                style={{ padding: '8px 14px', borderRadius: '20px', border: '1px solid var(--border)', background: 'var(--glass)', color: 'var(--text2)', cursor: 'pointer', fontSize: '12px', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 600, transition: 'var(--transition)' }}
              >
                {topic}
              </button>
            ))}
          </div>
          <button className="btn-primary" style={{ width: '100%', marginTop: '16px' }} onClick={() => navigate('/chat')}>
            OPEN AI CHAT 🤖
          </button>
        </div>
      </RevealOnScroll>
    </div>
  );
}
