import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../../utils/api';
import RevealOnScroll from '../../components/common/RevealOnScroll';

export default function PanchangPage() {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [lat, setLat] = useState(23.0);
  const [lng, setLng] = useState(72.6);

  const { data: panchang, isLoading } = useQuery({
    queryKey: ['panchang', date, lat, lng],
    queryFn: () => api.get(`/panchang?date=${date}&lat=${lat}&lng=${lng}`).then(r => r.data),
    staleTime: 1000 * 60 * 60
  });

  const prevDay = () => { const d = new Date(date); d.setDate(d.getDate() - 1); setDate(d.toISOString().split('T')[0]); };
  const nextDay = () => { const d = new Date(date); d.setDate(d.getDate() + 1); setDate(d.toISOString().split('T')[0]); };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '24px 16px' }}>
      <RevealOnScroll>
        <div style={{ marginBottom: '24px' }}>
          <div className="section-tag">✦ Vedic Calendar</div>
          <h1 className="section-title">Panchang & <span className="neon-gold">Muhurat</span></h1>
        </div>
      </RevealOnScroll>

      {/* Date nav */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
        <button onClick={prevDay} style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--glass)', color: 'var(--text)', cursor: 'pointer', fontSize: '16px' }}>←</button>
        <input type="date" value={date} onChange={e => setDate(e.target.value)} className="astro-input" style={{ flex: 1 }} />
        <button onClick={nextDay} style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--glass)', color: 'var(--text)', cursor: 'pointer', fontSize: '16px' }}>→</button>
      </div>

      {isLoading && <div style={{ textAlign: 'center', color: 'var(--text2)', padding: '40px', fontFamily: 'Space Grotesk, sans-serif' }}>✦ Computing Panchang...</div>}

      {panchang && (
        <>
          {/* Main Panchang */}
          <RevealOnScroll>
            <div className="glass-card" style={{ marginBottom: '16px' }}>
              <div style={{ fontSize: '11px', color: 'var(--text3)', fontFamily: 'Space Grotesk, sans-serif', letterSpacing: '2px', marginBottom: '16px' }}>PANCHANG — {new Date(date).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }).toUpperCase()}</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                {[
                  ['Tithi', panchang.tithi, 'var(--purple)'],
                  ['Nakshatra', panchang.nakshatra, 'var(--cyan)'],
                  ['Yoga', panchang.yoga, 'var(--gold)'],
                  ['Karana', panchang.karana, 'var(--green)'],
                ].map(([label, val, color]) => (
                  <div key={label} style={{ background: 'var(--glass)', border: '1px solid var(--border)', borderRadius: '10px', padding: '12px' }}>
                    <div style={{ fontSize: '10px', color: 'var(--text3)', fontFamily: 'Space Grotesk, sans-serif', marginBottom: '4px' }}>{label}</div>
                    <div style={{ fontSize: '15px', fontWeight: 700, color, fontFamily: 'Space Grotesk, sans-serif' }}>{val}</div>
                  </div>
                ))}
              </div>
            </div>
          </RevealOnScroll>

          {/* Sun/Moon times */}
          <RevealOnScroll delay={0.1}>
            <div className="glass-card" style={{ marginBottom: '16px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
                {[
                  ['🌅 Sunrise', panchang.sunrise, 'var(--gold)'],
                  ['🌇 Sunset', panchang.sunset, 'var(--orange)'],
                  ['🌙 Moonrise', panchang.moonrise, 'var(--cyan)'],
                ].map(([label, val, color]) => (
                  <div key={label} style={{ textAlign: 'center', padding: '12px', background: 'var(--glass)', borderRadius: '10px', border: '1px solid var(--border)' }}>
                    <div style={{ fontSize: '12px', color: 'var(--text3)', fontFamily: 'Space Grotesk, sans-serif', marginBottom: '4px' }}>{label}</div>
                    <div style={{ fontSize: '18px', fontWeight: 700, color, fontFamily: 'Orbitron, sans-serif' }}>{val}</div>
                  </div>
                ))}
              </div>
            </div>
          </RevealOnScroll>

          {/* Auspicious */}
          <RevealOnScroll delay={0.2}>
            <div style={{ background: 'rgba(0,255,159,0.06)', border: '1px solid rgba(0,255,159,0.2)', borderRadius: '12px', padding: '16px', marginBottom: '12px' }}>
              <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--green)', fontFamily: 'Space Grotesk, sans-serif', marginBottom: '8px' }}>✓ Auspicious Timings</div>
              <div style={{ fontSize: '13px', color: 'var(--text2)', fontFamily: 'Space Grotesk, sans-serif' }}>
                <div>Abhijit Muhurat: <span style={{ color: 'var(--green)', fontWeight: 600 }}>{panchang.abhijitMuhurat}</span></div>
                <div style={{ marginTop: '4px' }}>Brahma Muhurat: <span style={{ color: 'var(--green)', fontWeight: 600 }}>{panchang.auspicious?.brahma}</span></div>
              </div>
            </div>
          </RevealOnScroll>

          {/* Inauspicious */}
          <RevealOnScroll delay={0.3}>
            <div style={{ background: 'rgba(255,0,0,0.05)', border: '1px solid rgba(255,0,0,0.2)', borderRadius: '12px', padding: '16px' }}>
              <div style={{ fontSize: '13px', fontWeight: 700, color: '#FF6B6B', fontFamily: 'Space Grotesk, sans-serif', marginBottom: '8px' }}>⚠ Inauspicious Timings</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
                {[['Rahu Kaal', panchang.inauspicious?.rahuKaal], ['Yamaganda', panchang.inauspicious?.yamaganda], ['Gulika', panchang.inauspicious?.gulika]].map(([label, val]) => (
                  <div key={label} style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '10px', color: 'var(--text3)', fontFamily: 'Space Grotesk, sans-serif' }}>{label}</div>
                    <div style={{ fontSize: '12px', color: '#FF6B6B', fontWeight: 600, fontFamily: 'Space Grotesk, sans-serif', marginTop: '2px' }}>{val}</div>
                  </div>
                ))}
              </div>
            </div>
          </RevealOnScroll>
        </>
      )}
    </div>
  );
}
