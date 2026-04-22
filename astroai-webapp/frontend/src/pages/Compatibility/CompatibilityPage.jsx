import React, { useState } from 'react';
import { motion } from 'framer-motion';
import api from '../../utils/api';
import RevealOnScroll from '../../components/common/RevealOnScroll';
import { toast } from 'react-toastify';

const PersonForm = ({ label, data, onChange }) => (
  <div className="glass-card">
    <div style={{ fontSize: '11px', color: 'var(--text3)', fontFamily: 'Space Grotesk, sans-serif', letterSpacing: '2px', marginBottom: '12px' }}>{label}</div>
    <input className="astro-input" style={{ marginBottom: '8px' }} placeholder="Name" value={data.name} onChange={e => onChange('name', e.target.value)} />
    <input className="astro-input" style={{ marginBottom: '8px' }} type="date" value={data.dob} onChange={e => onChange('dob', e.target.value)} />
    <input className="astro-input" style={{ marginBottom: '8px' }} type="time" value={data.tob} onChange={e => onChange('tob', e.target.value)} />
    <input className="astro-input" placeholder="Place of Birth" value={data.place} onChange={e => onChange('place', e.target.value)} />
  </div>
);

export default function CompatibilityPage() {
  const [p1, setP1] = useState({ name: '', dob: '', tob: '12:00', place: '', lat: 23, lng: 72 });
  const [p2, setP2] = useState({ name: '', dob: '', tob: '12:00', place: '', lat: 23, lng: 72 });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const check = async () => {
    if (!p1.dob || !p2.dob) return toast.warning('Please enter birth dates for both persons');
    setLoading(true);
    try {
      const { data } = await api.post('/compatibility/check', {
        person1: { ...p1, lat: p1.lat, lng: p1.lng },
        person2: { ...p2, lat: p2.lat, lng: p2.lng }
      });
      setResult(data);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Error checking compatibility');
    } finally {
      setLoading(false);
    }
  };

  const pct = result?.compatibility?.percentage || 0;
  const circumference = 2 * Math.PI * 54;
  const offset = circumference * (1 - pct / 100);

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '24px 16px' }}>
      <RevealOnScroll>
        <div style={{ marginBottom: '24px' }}>
          <div className="section-tag">✦ Kundli Milan</div>
          <h1 className="section-title">Compatibility <span style={{ color: 'var(--pink)', textShadow: '0 0 10px var(--pink)' }}>Check</span></h1>
        </div>
      </RevealOnScroll>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
        <PersonForm label="PERSON A" data={p1} onChange={(k, v) => setP1(f => ({ ...f, [k]: v }))} />
        <PersonForm label="PERSON B" data={p2} onChange={(k, v) => setP2(f => ({ ...f, [k]: v }))} />
      </div>

      <button className="btn-primary" style={{ width: '100%', marginBottom: '24px' }} onClick={check} disabled={loading}>
        {loading ? '✦ COMPUTING...' : 'CHECK COMPATIBILITY ♥'}
      </button>

      {result && (
        <RevealOnScroll>
          {/* Dial */}
          <div className="glass-card" style={{ textAlign: 'center', marginBottom: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '24px', marginBottom: '20px' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '32px' }}>♈</div>
                <div style={{ fontSize: '13px', color: 'var(--text2)', fontFamily: 'Space Grotesk, sans-serif' }}>{result.person1.name}</div>
                <div style={{ fontSize: '11px', color: 'var(--text3)' }}>{result.person1.moonSign} Moon</div>
              </div>
              <div style={{ fontSize: '24px', color: 'var(--pink)' }}>♥</div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '32px' }}>♋</div>
                <div style={{ fontSize: '13px', color: 'var(--text2)', fontFamily: 'Space Grotesk, sans-serif' }}>{result.person2.name}</div>
                <div style={{ fontSize: '11px', color: 'var(--text3)' }}>{result.person2.moonSign} Moon</div>
              </div>
            </div>

            <div style={{ position: 'relative', width: '160px', height: '160px', margin: '0 auto 16px' }}>
              <svg width="160" height="160" viewBox="0 0 160 160">
                <circle cx="80" cy="80" r="54" fill="none" stroke="var(--bg3)" strokeWidth="12" />
                <motion.circle
                  cx="80" cy="80" r="54" fill="none" stroke="var(--purple)" strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  initial={{ strokeDashoffset: circumference }}
                  animate={{ strokeDashoffset: offset }}
                  transition={{ duration: 2, ease: 'easeOut' }}
                  style={{ transformOrigin: '50% 50%', transform: 'rotate(-90deg)', filter: 'drop-shadow(0 0 8px var(--purple))' }}
                />
              </svg>
              <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', textAlign: 'center' }}>
                <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '32px', fontWeight: 900, color: 'var(--text)' }}>{pct}%</div>
                <div style={{ fontSize: '10px', color: 'var(--text2)', fontFamily: 'Space Grotesk, sans-serif' }}>MATCH</div>
              </div>
            </div>

            <div style={{ display: 'inline-block', padding: '6px 20px', borderRadius: '20px', background: pct >= 28 ? 'rgba(0,255,159,0.1)' : pct >= 18 ? 'rgba(255,215,0,0.1)' : 'rgba(255,0,0,0.1)', border: `1px solid ${pct >= 28 ? 'var(--green)' : pct >= 18 ? 'var(--gold)' : '#FF6B6B'}`, color: pct >= 28 ? 'var(--green)' : pct >= 18 ? 'var(--gold)' : '#FF6B6B', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: '14px' }}>
              {result.compatibility.verdict}
            </div>
          </div>

          {/* Ashtakoot scores */}
          <div className="glass-card">
            <div style={{ fontSize: '11px', color: 'var(--text3)', fontFamily: 'Space Grotesk, sans-serif', letterSpacing: '2px', marginBottom: '16px' }}>ASHTAKOOT SCORING</div>
            {Object.entries(result.compatibility.scores).map(([koot, score]) => {
              const max = result.compatibility.maxScores[koot];
              const pctBar = (score / max) * 100;
              return (
                <div key={koot} style={{ marginBottom: '10px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '4px', fontFamily: 'Space Grotesk, sans-serif' }}>
                    <span style={{ color: 'var(--text2)' }}>{koot.replace('_', ' ')}</span>
                    <span style={{ color: pctBar >= 70 ? 'var(--green)' : pctBar >= 40 ? 'var(--gold)' : '#FF6B6B' }}>{score}/{max}</span>
                  </div>
                  <div className="progress-bar">
                    <motion.div
                      className="progress-fill"
                      initial={{ width: 0 }}
                      animate={{ width: `${pctBar}%` }}
                      transition={{ duration: 1, delay: 0.2 }}
                      style={{ background: pctBar >= 70 ? 'var(--green)' : pctBar >= 40 ? 'var(--gold)' : '#FF6B6B' }}
                    />
                  </div>
                </div>
              );
            })}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '12px', padding: '10px', background: 'var(--glass)', borderRadius: '8px', border: '1px solid var(--border)' }}>
              <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, color: 'var(--text)' }}>Total Score</span>
              <span style={{ fontFamily: 'Orbitron, sans-serif', fontWeight: 900, color: 'var(--purple)' }}>{result.compatibility.total}/{result.compatibility.maxTotal}</span>
            </div>
          </div>
        </RevealOnScroll>
      )}
    </div>
  );
}
