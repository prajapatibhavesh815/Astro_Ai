import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { fetchHoroscope, selectHoroscope, selectHoroscopeError, setPeriod } from '../../store/slices/horoscopeSlice';
import RevealOnScroll from '../../components/common/RevealOnScroll';

const SIGNS = [
  { name: 'Aries',       key: 'aries',       emoji: '♈', dates: 'Mar 21 – Apr 19' },
  { name: 'Taurus',      key: 'taurus',      emoji: '♉', dates: 'Apr 20 – May 20' },
  { name: 'Gemini',      key: 'gemini',      emoji: '♊', dates: 'May 21 – Jun 20' },
  { name: 'Cancer',      key: 'cancer',      emoji: '♋', dates: 'Jun 21 – Jul 22' },
  { name: 'Leo',         key: 'leo',         emoji: '♌', dates: 'Jul 23 – Aug 22' },
  { name: 'Virgo',       key: 'virgo',       emoji: '♍', dates: 'Aug 23 – Sep 22' },
  { name: 'Libra',       key: 'libra',       emoji: '♎', dates: 'Sep 23 – Oct 22' },
  { name: 'Scorpio',     key: 'scorpio',     emoji: '♏', dates: 'Oct 23 – Nov 21' },
  { name: 'Sagittarius', key: 'sagittarius', emoji: '♐', dates: 'Nov 22 – Dec 21' },
  { name: 'Capricorn',   key: 'capricorn',   emoji: '♑', dates: 'Dec 22 – Jan 19' },
  { name: 'Aquarius',    key: 'aquarius',    emoji: '♒', dates: 'Jan 20 – Feb 18' },
  { name: 'Pisces',      key: 'pisces',      emoji: '♓', dates: 'Feb 19 – Mar 20' },
];

const PERIODS = ['daily', 'weekly', 'monthly', 'yearly'];

const SCORE_LABEL = { 1: 'Poor', 2: 'Fair', 3: 'Good', 4: 'Great', 5: 'Excellent' };
const SCORE_COLOR = { 1: '#FF6B6B', 2: '#FF8C00', 3: '#FFD700', 4: '#00D4FF', 5: '#00FF9F' };

function ScoreBar({ score }) {
  const color = SCORE_COLOR[score] || '#9B7EC8';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      {[1, 2, 3, 4, 5].map(i => (
        <motion.div
          key={i}
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ delay: i * 0.08 }}
          style={{
            width: 6, height: i <= score ? 18 : 8,
            borderRadius: 3,
            background: i <= score ? color : 'var(--bg3)',
            transformOrigin: 'bottom',
          }}
        />
      ))}
      <span style={{ fontSize: 11, color, fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700 }}>
        {SCORE_LABEL[score] || ''}
      </span>
    </div>
  );
}

export default function HoroscopePage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector(s => s.auth);
  const { sign: reduxSign, period: reduxPeriod, lang, loading, cache } = useSelector(s => s.horoscope);
  const horoscopeError = useSelector(selectHoroscopeError);

  // Default to user's own sign, fallback to aries
  const [selectedSign, setSelectedSign] = useState(reduxSign || user?.sunSign || 'aries');
  const [period, setPeriodLocal] = useState(reduxPeriod || 'daily');

  const cacheKey = `${selectedSign}:${period}:${lang}`;
  const horoscope = cache[cacheKey] || null;

  // Fetch whenever sign or period changes
  useEffect(() => {
    dispatch(fetchHoroscope({ sign: selectedSign, period, lang }));
  }, [selectedSign, period, lang]);

  const signObj = SIGNS.find(s => s.key === selectedSign);

  const handlePeriod = (p) => {
    setPeriodLocal(p);
    dispatch(setPeriod(p));
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '24px 16px' }}>

      {/* Header */}
      <RevealOnScroll>
        <div style={{ marginBottom: '20px' }}>
          <div className="section-tag">✦ Horoscope</div>
          <h1 className="section-title">
            Cosmic <span style={{ color: 'var(--cyan)', textShadow: '0 0 10px var(--cyan)' }}>Predictions</span>
          </h1>
          {user?.sunSign && (
            <div style={{ fontSize: 13, color: 'var(--text3)', fontFamily: 'Space Grotesk, sans-serif', marginTop: 4 }}>
              Your sign: <span style={{ color: 'var(--purple)', fontWeight: 700, textTransform: 'capitalize' }}>{user.sunSign}</span>
            </div>
          )}
        </div>
      </RevealOnScroll>

      {/* Period selector */}
      <div style={{ display: 'flex', gap: 4, marginBottom: 16, background: 'var(--bg2)', padding: 4, borderRadius: 12, border: '1px solid var(--border)' }}>
        {PERIODS.map(p => (
          <button
            key={p}
            onClick={() => handlePeriod(p)}
            style={{
              flex: 1, padding: '8px', borderRadius: 8, border: 'none',
              background: period === p ? 'var(--purple)' : 'transparent',
              color: period === p ? '#fff' : 'var(--text2)',
              cursor: 'pointer', fontSize: 12,
              fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700,
              textTransform: 'capitalize', transition: 'var(--transition)',
            }}
          >
            {p}
          </button>
        ))}
      </div>

      {/* Sign selector */}
      <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 8, marginBottom: 20, scrollbarWidth: 'none' }}>
        {SIGNS.map(s => (
          <button
            key={s.key}
            onClick={() => setSelectedSign(s.key)}
            style={{
              flexShrink: 0, padding: '8px 12px', borderRadius: 12,
              border: `1px solid ${selectedSign === s.key ? 'var(--purple)' : 'var(--border)'}`,
              background: selectedSign === s.key ? 'rgba(123,47,190,0.2)' : 'var(--glass)',
              cursor: 'pointer', textAlign: 'center', transition: 'var(--transition)',
              position: 'relative',
            }}
          >
            {/* "Your sign" dot */}
            {s.key === user?.sunSign && (
              <div style={{
                position: 'absolute', top: 4, right: 4,
                width: 6, height: 6, borderRadius: '50%',
                background: 'var(--gold)', boxShadow: '0 0 6px var(--gold)',
              }} />
            )}
            <div style={{ fontSize: 20 }}>{s.emoji}</div>
            <div style={{ fontSize: 10, color: selectedSign === s.key ? 'var(--purple)' : 'var(--text2)', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 600, marginTop: 2 }}>
              {s.name}
            </div>
          </button>
        ))}
      </div>

      {/* Loading */}
      {loading && !horoscope && (
        <div className="glass-card" style={{ textAlign: 'center', padding: 40 }}>
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: 'linear' }} style={{ fontSize: 40, display: 'inline-block', marginBottom: 12 }}>✦</motion.div>
          <div style={{ color: 'var(--text2)', fontFamily: 'Space Grotesk, sans-serif' }}>Reading the stars…</div>
        </div>
      )}

      {/* Error state */}
      {horoscopeError && !horoscope && !loading && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card"
          style={{ textAlign: 'center', padding: '40px 24px', borderColor: 'rgba(255,107,107,0.3)' }}
        >
          <div style={{ fontSize: 48, marginBottom: 16 }}>🌌</div>
          <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 16, fontWeight: 900, color: '#FF6B6B', marginBottom: 8 }}>
            Horoscope Unavailable
          </div>
          <div style={{ fontSize: 13, color: 'var(--text2)', fontFamily: 'Space Grotesk, sans-serif', lineHeight: 1.7, marginBottom: 20, maxWidth: 360, margin: '0 auto 20px' }}>
            The stars are temporarily out of reach. Our horoscope service is unavailable right now. Please try again in a few minutes.
          </div>
          <button
            className="btn-primary"
            style={{ fontSize: 12, padding: '10px 24px' }}
            onClick={() => dispatch(fetchHoroscope({ sign: selectedSign, period, lang }))}
          >
            ↻ Try Again
          </button>
        </motion.div>
      )}

      {/* Horoscope card */}
      <AnimatePresence mode="wait">
        {horoscope && (
          <motion.div key={cacheKey} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>

            {/* Hero */}
            <div className="glass-card" style={{ marginBottom: 16, background: `linear-gradient(135deg, rgba(123,47,190,0.12), rgba(0,212,255,0.05))`, borderColor: horoscope.colorHex ? `${horoscope.colorHex}44` : 'var(--border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 30, repeat: Infinity, ease: 'linear' }} style={{ fontSize: 52 }}>
                  {signObj?.emoji}
                </motion.div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 20, fontWeight: 900, color: 'var(--text)' }}>
                    {signObj?.name}
                    {horoscope.zodiac?.symbol && <span style={{ marginLeft: 8, color: 'var(--text3)' }}>{horoscope.zodiac.symbol}</span>}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text3)', fontFamily: 'Space Grotesk, sans-serif', marginTop: 2 }}>
                    {signObj?.dates} · {period.charAt(0).toUpperCase() + period.slice(1)} · {horoscope.date}
                  </div>
                  {horoscope.zodiac?.element && (
                    <div style={{ fontSize: 11, color: 'var(--cyan)', fontFamily: 'Space Grotesk, sans-serif', marginTop: 2 }}>
                      {horoscope.zodiac.element} sign
                    </div>
                  )}
                </div>
              </div>

              {/* Mood */}
              {horoscope.mood && (
                <div style={{ padding: '8px 12px', borderRadius: 8, background: 'rgba(123,47,190,0.1)', border: '1px solid rgba(123,47,190,0.2)', marginBottom: 16, fontSize: 13, color: 'var(--text2)', fontFamily: 'Space Grotesk, sans-serif' }}>
                  🌙 <strong style={{ color: 'var(--text)' }}>Today's Mood:</strong> {horoscope.mood}
                </div>
              )}

              {/* General prediction */}
              {horoscope.horoscope?.general && (
                <p style={{ fontSize: 14, color: 'var(--text)', lineHeight: 1.8, fontFamily: 'Space Grotesk, sans-serif', marginBottom: 0 }}>
                  {horoscope.horoscope.general}
                </p>
              )}
            </div>

            {/* Lucky info row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginBottom: 16 }}>
              {[
                ['🎨 Lucky Color', horoscope.color, horoscope.colorHex || 'var(--gold)'],
                ['🔢 Lucky Number', horoscope.luckyNumber, 'var(--cyan)'],
                ['⏰ Lucky Time', horoscope.luckyTime, 'var(--green)'],
              ].map(([label, val, color]) => val != null && (
                <div key={label} style={{ textAlign: 'center', padding: '12px 8px', background: 'var(--glass)', borderRadius: 10, border: '1px solid var(--border)' }}>
                  <div style={{ fontSize: 10, color: 'var(--text3)', fontFamily: 'Space Grotesk, sans-serif', marginBottom: 4 }}>{label}</div>
                  <div style={{ fontSize: 14, fontWeight: 700, color, fontFamily: 'Space Grotesk, sans-serif' }}>{val}</div>
                </div>
              ))}
            </div>

            {/* Compatibility */}
            {horoscope.compatibility?.length > 0 && (
              <div className="glass-card" style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 11, letterSpacing: 2, color: 'var(--pink)', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, marginBottom: 10 }}>
                  💑 COMPATIBLE WITH
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {horoscope.compatibility.map(c => {
                    const s = SIGNS.find(x => x.name.toLowerCase() === c.toLowerCase());
                    return (
                      <div key={c} style={{ padding: '6px 14px', borderRadius: 20, background: 'rgba(255,0,170,0.1)', border: '1px solid rgba(255,0,170,0.3)', fontSize: 13, color: 'var(--pink)', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 600 }}>
                        {s?.emoji} {c}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Category predictions */}
            {horoscope.horoscope && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
                {[
                  { key: 'career',  label: '💼 Career',  color: 'var(--gold)' },
                  { key: 'finance', label: '💰 Finance', color: 'var(--green)' },
                  { key: 'health',  label: '💚 Health',  color: 'var(--cyan)' },
                  { key: 'romance', label: '❤️ Romance', color: 'var(--pink)' },
                ].map(({ key, label, color }) => horoscope.horoscope[key] && (
                  <div key={key} style={{ padding: 14, background: 'var(--glass)', borderRadius: 12, border: '1px solid var(--border)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                      <div style={{ fontSize: 12, fontWeight: 700, color, fontFamily: 'Space Grotesk, sans-serif' }}>{label}</div>
                      {horoscope.horoscopeScore?.[key] && <ScoreBar score={horoscope.horoscopeScore[key]} />}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--text2)', lineHeight: 1.6, fontFamily: 'Space Grotesk, sans-serif' }}>
                      {horoscope.horoscope[key]}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Scores summary */}
            {horoscope.horoscopeScore && (
              <div className="glass-card" style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 11, letterSpacing: 2, color: 'var(--cyan)', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, marginBottom: 12 }}>
                  TODAY'S COSMIC SCORES
                </div>
                {Object.entries(horoscope.horoscopeScore).map(([key, score]) => (
                  <div key={key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                    <span style={{ fontSize: 13, color: 'var(--text2)', fontFamily: 'Space Grotesk, sans-serif', textTransform: 'capitalize' }}>{key}</span>
                    <ScoreBar score={score} />
                  </div>
                ))}
              </div>
            )}

            {/* Chat CTA */}
            <div className="glass-card" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 13, color: 'var(--text2)', fontFamily: 'Space Grotesk, sans-serif', marginBottom: 12 }}>
                Want a deeper reading for <strong style={{ color: 'var(--text)' }}>{signObj?.name}</strong>?
              </div>
              <button
                className="btn-primary"
                style={{ width: '100%' }}
                onClick={() => navigate('/chat')}
              >
                🤖 ASK ASTROAI
              </button>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
