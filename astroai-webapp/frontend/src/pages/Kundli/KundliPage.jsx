import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { fetchMyKundli } from '../../store/slices/kundliSlice';
import RevealOnScroll from '../../components/common/RevealOnScroll';

const SIGNS = ['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'];
const SIGN_ABBR = ['Ar','Ta','Ge','Ca','Le','Vi','Li','Sc','Sa','Cp','Aq','Pi'];

// North Indian Kundli chart layout (house positions in grid)
const NORTH_INDIAN_LAYOUT = [
  [12, 1, 2, 3],
  [11, null, null, 4],
  [10, null, null, 5],
  [9, 8, 7, 6]
];

function KundliChart({ kundli }) {
  if (!kundli) return null;
  const { houses, lagna } = kundli;

  const getHouseContent = (houseNum) => {
    const house = houses?.find(h => h.house === houseNum);
    if (!house) return null;
    return { sign: SIGN_ABBR[house.sign], planets: house.planets || [] };
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2px', maxWidth: '320px', margin: '0 auto' }}>
      {NORTH_INDIAN_LAYOUT.flat().map((houseNum, idx) => {
        if (houseNum === null) {
          // Center cells
          const centerIdx = [5, 6, 9, 10].indexOf(idx);
          if (centerIdx === 0) return (
            <div key={idx} style={{ gridColumn: '2/4', gridRow: '2/4', background: 'rgba(255,215,0,0.05)', border: '1px solid rgba(255,215,0,0.2)', borderRadius: '4px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '8px', minHeight: '80px' }}>
              <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '13px', fontWeight: 900, color: 'var(--gold)' }}>{kundli.lagna?.signName?.slice(0,3)}</div>
              <div style={{ fontSize: '10px', color: 'var(--text3)', fontFamily: 'Space Grotesk, sans-serif', marginTop: '4px' }}>Lagna</div>
            </div>
          );
          return null;
        }
        const content = getHouseContent(houseNum);
        const isLagna = houseNum === 1;
        return (
          <div key={idx} style={{ background: isLagna ? 'rgba(123,47,190,0.15)' : 'rgba(123,47,190,0.05)', border: `1px solid ${isLagna ? 'var(--purple)' : 'var(--border)'}`, borderRadius: '4px', padding: '6px 4px', minHeight: '60px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '2px' }}>
            <div style={{ fontSize: '9px', color: 'var(--text3)', fontFamily: 'Space Grotesk, sans-serif' }}>{houseNum}{isLagna ? ' Asc' : ''}</div>
            <div style={{ fontSize: '10px', color: 'var(--text2)', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 600 }}>{content?.sign}</div>
            {content?.planets.map(p => (
              <div key={p} style={{ fontSize: '9px', color: 'var(--cyan)' }}>{p.slice(0, 2)}</div>
            ))}
          </div>
        );
      })}
    </div>
  );
}

export default function KundliPage() {
  const dispatch = useDispatch();
  const { data: kundli, loading } = useSelector(s => s.kundli);
  const [activeTab, setActiveTab] = useState('chart');

  useEffect(() => { dispatch(fetchMyKundli()); }, []);

  const tabs = ['chart', 'planets', 'dashas', 'yogas'];

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '24px 16px' }}>
      <RevealOnScroll>
        <div style={{ marginBottom: '24px' }}>
          <div className="section-tag">✦ Birth Chart</div>
          <h1 className="section-title">Your <span className="neon-purple">Kundli</span></h1>
        </div>
      </RevealOnScroll>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '4px', marginBottom: '24px', background: 'var(--bg2)', padding: '4px', borderRadius: '12px', border: '1px solid var(--border)' }}>
        {tabs.map(t => (
          <button key={t} onClick={() => setActiveTab(t)} style={{ flex: 1, padding: '8px', borderRadius: '8px', border: 'none', background: activeTab === t ? 'var(--purple)' : 'transparent', color: activeTab === t ? '#fff' : 'var(--text2)', cursor: 'pointer', fontSize: '12px', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, textTransform: 'capitalize', transition: 'var(--transition)' }}>
            {t}
          </button>
        ))}
      </div>

      {loading && <div style={{ textAlign: 'center', color: 'var(--text2)', padding: '40px', fontFamily: 'Space Grotesk, sans-serif' }}>✦ Computing your chart...</div>}

      {kundli && (
        <>
          {activeTab === 'chart' && (
            <RevealOnScroll>
              <div className="glass-card" style={{ marginBottom: '16px' }}>
                <div style={{ textAlign: 'center', marginBottom: '16px' }}>
                  <div style={{ fontSize: '11px', color: 'var(--text3)', fontFamily: 'Space Grotesk, sans-serif', letterSpacing: '2px', marginBottom: '8px' }}>NORTH INDIAN STYLE</div>
                  <KundliChart kundli={kundli} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', marginTop: '16px' }}>
                  {[['Lagna', kundli.lagna?.signName], ['Sun Sign', kundli.sunSign], ['Moon Sign', kundli.moonSign]].map(([label, val]) => (
                    <div key={label} style={{ textAlign: 'center', padding: '10px', background: 'var(--glass)', borderRadius: '8px', border: '1px solid var(--border)' }}>
                      <div style={{ fontSize: '10px', color: 'var(--text3)', fontFamily: 'Space Grotesk, sans-serif' }}>{label}</div>
                      <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text)', fontFamily: 'Space Grotesk, sans-serif', marginTop: '2px' }}>{val}</div>
                    </div>
                  ))}
                </div>
              </div>
            </RevealOnScroll>
          )}

          {activeTab === 'planets' && (
            <RevealOnScroll>
              <div className="glass-card">
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      {['Planet', 'Sign', 'Degree', 'Nakshatra', 'R'].map(h => (
                        <th key={h} style={{ padding: '8px', textAlign: 'left', fontSize: '11px', color: 'var(--text3)', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700 }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(kundli.planets || {}).map(([name, p]) => (
                      <tr key={name} style={{ borderBottom: '1px solid rgba(123,47,190,0.1)' }}>
                        <td style={{ padding: '8px', fontSize: '13px', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, color: 'var(--text)' }}>{name}</td>
                        <td style={{ padding: '8px', fontSize: '13px', color: 'var(--cyan)', fontFamily: 'Space Grotesk, sans-serif' }}>{p.signName}</td>
                        <td style={{ padding: '8px', fontSize: '12px', color: 'var(--text2)', fontFamily: 'JetBrains Mono, monospace' }}>{p.degree?.toFixed(1)}°</td>
                        <td style={{ padding: '8px', fontSize: '11px', color: 'var(--text2)', fontFamily: 'Space Grotesk, sans-serif' }}>{p.nakshatra}</td>
                        <td style={{ padding: '8px', fontSize: '12px', color: p.retrograde ? '#FF6B6B' : 'var(--text3)' }}>{p.retrograde ? 'R' : '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </RevealOnScroll>
          )}

          {activeTab === 'dashas' && (
            <RevealOnScroll>
              <div className="glass-card">
                <div style={{ fontSize: '11px', color: 'var(--text3)', fontFamily: 'Space Grotesk, sans-serif', letterSpacing: '2px', marginBottom: '16px' }}>VIMSHOTTARI DASHA TIMELINE</div>
                {kundli.dashas?.map((d, i) => {
                  const now = new Date();
                  const isCurrent = new Date(d.start) <= now && new Date(d.end) >= now;
                  return (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px', borderRadius: '8px', background: isCurrent ? 'rgba(123,47,190,0.15)' : 'transparent', border: isCurrent ? '1px solid var(--purple)' : '1px solid transparent', marginBottom: '4px' }}>
                      <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: isCurrent ? 'var(--purple)' : 'var(--bg3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontFamily: 'Orbitron, sans-serif', fontWeight: 900, color: isCurrent ? '#fff' : 'var(--text3)', flexShrink: 0 }}>
                        {d.years}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '14px', fontWeight: 700, color: isCurrent ? 'var(--text)' : 'var(--text2)', fontFamily: 'Space Grotesk, sans-serif' }}>
                          {d.lord} Mahadasha {isCurrent && <span className="tag-pill tag-purple" style={{ marginLeft: '8px' }}>CURRENT</span>}
                        </div>
                        <div style={{ fontSize: '11px', color: 'var(--text3)', fontFamily: 'JetBrains Mono, monospace', marginTop: '2px' }}>{d.start} → {d.end}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </RevealOnScroll>
          )}

          {activeTab === 'yogas' && (
            <RevealOnScroll>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {kundli.yogas?.length > 0 ? kundli.yogas.map((y, i) => (
                  <div key={i} className="glass-card">
                    <div style={{ fontSize: '16px', fontWeight: 700, color: 'var(--gold)', fontFamily: 'Space Grotesk, sans-serif', marginBottom: '6px' }}>✦ {y.name}</div>
                    <div style={{ fontSize: '14px', color: 'var(--text2)', lineHeight: 1.6 }}>{y.description}</div>
                  </div>
                )) : (
                  <div className="glass-card" style={{ textAlign: 'center', color: 'var(--text2)', fontFamily: 'Space Grotesk, sans-serif' }}>
                    No major yogas detected in this chart.
                  </div>
                )}
              </div>
            </RevealOnScroll>
          )}
        </>
      )}
    </div>
  );
}
