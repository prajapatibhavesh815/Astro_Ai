const DesignSection = () => {
  return (
    <section id="design" style={{ maxWidth: '1200px', margin: '0 auto', padding: '100px 24px' }}>
      <div className="reveal">
        <div className="section-tag">✦ Design System</div>
        <div className="section-title">
          Y2K Retro + <span className="neon-accent">Cosmic</span> Theme
        </div>
        <div className="section-sub">
          Color tokens for both dark and light themes. Typography, animations, and component library — all designed for a nostalgic yet modern feel.
        </div>
      </div>

      <div className="reveal">
        <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '16px', fontWeight: 700, color: 'var(--text)', marginBottom: '16px' }}>
          Dark Theme Colors
        </div>
        <div className="palette-grid">
          <div className="swatch">
            <div className="swatch-color" style={{ background: '#0A0014' }}>
              <span className="swatch-hex" style={{ color: '#fff', fontSize: '10px' }}>#0A0014</span>
            </div>
            <div className="swatch-info">
              <div className="swatch-name">--bg</div>
              <div className="swatch-use">Deep space black</div>
            </div>
          </div>
          <div className="swatch">
            <div className="swatch-color" style={{ background: '#7B2FBE' }}>
              <span className="swatch-hex" style={{ color: '#fff', fontSize: '10px' }}>#7B2FBE</span>
            </div>
            <div className="swatch-info">
              <div className="swatch-name">--purple</div>
              <div className="swatch-use">Brand / primary</div>
            </div>
          </div>
          <div className="swatch">
            <div className="swatch-color" style={{ background: '#FFD700' }}>
              <span className="swatch-hex" style={{ color: '#1A0533', fontSize: '10px' }}>#FFD700</span>
            </div>
            <div className="swatch-info">
              <div className="swatch-name">--gold</div>
              <div className="swatch-use">Stars / Y2K accent</div>
            </div>
          </div>
          <div className="swatch">
            <div className="swatch-color" style={{ background: '#00D4FF' }}>
              <span className="swatch-hex" style={{ color: '#000', fontSize: '10px' }}>#00D4FF</span>
            </div>
            <div className="swatch-info">
              <div className="swatch-name">--cyan</div>
              <div className="swatch-use">Links / AI / neon</div>
            </div>
          </div>
          <div className="swatch">
            <div className="swatch-color" style={{ background: '#FF00AA' }}>
              <span className="swatch-hex" style={{ color: '#fff', fontSize: '10px' }}>#FF00AA</span>
            </div>
            <div className="swatch-info">
              <div className="swatch-name">--pink</div>
              <div className="swatch-use">Love / compatibility</div>
            </div>
          </div>
          <div className="swatch">
            <div className="swatch-color" style={{ background: '#00FF9F' }}>
              <span className="swatch-hex" style={{ color: '#0A0014', fontSize: '10px' }}>#00FF9F</span>
            </div>
            <div className="swatch-info">
              <div className="swatch-name">--green</div>
              <div className="swatch-use">Health / success</div>
            </div>
          </div>
        </div>
      </div>

      <div className="reveal" style={{ marginTop: '40px' }}>
        <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '16px', fontWeight: 700, color: 'var(--text)', marginBottom: '16px' }}>
          Typography Scale
        </div>
        <div className="glass-card">
          <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '42px', fontWeight: 900, color: 'var(--purple)', textShadow: '0 0 20px var(--purple)', marginBottom: '8px' }}>
            Orbitron — Hero Titles
          </div>
          <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '24px', fontWeight: 700, color: 'var(--text)', marginBottom: '8px' }}>
            Space Grotesk — Section Headings & UI Labels
          </div>
          <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '16px', color: 'var(--text2)', lineHeight: 1.7, marginBottom: '8px' }}>
            Inter — Body text, descriptions, and longer content passages for optimal readability across all devices.
          </div>
          <div style={{ fontFamily: 'Cinzel Decorative, serif', fontSize: '20px', color: 'var(--gold)', marginBottom: '8px' }}>
            Cinzel Decorative — Sign Names & Mystical Titles
          </div>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '14px', color: 'var(--cyan)' }}>
            JetBrains Mono — Code blocks, data, Kundli positions, API routes
          </div>
        </div>
      </div>

      <div className="reveal" style={{ marginTop: '40px' }}>
        <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '16px', fontWeight: 700, color: 'var(--text)', marginBottom: '16px' }}>
          UI Component Demos
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
          <div className="component-demo">
            <div className="demo-label">Input Field</div>
            <input className="demo-input" placeholder="Date of Birth — 21 March 1995" readOnly />
            <div style={{ marginTop: '12px' }}>
              <div className="demo-label" style={{ marginTop: '8px' }}>Pill Selectors</div>
              <div className="pill-group">
                <div className="pill active">♈ Aries</div>
                <div className="pill">♉ Taurus</div>
                <div className="pill">♊ Gemini</div>
              </div>
            </div>
          </div>
          <div className="component-demo">
            <div className="demo-label">Cosmic Energy Bars</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px', fontFamily: 'Space Grotesk, sans-serif' }}>
                  <span style={{ color: 'var(--text2)' }}>Love</span>
                  <span style={{ color: 'var(--pink)' }}>82%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: '82%', background: 'linear-gradient(90deg, var(--pink), #FF69B4)' }} />
                </div>
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px', fontFamily: 'Space Grotesk, sans-serif' }}>
                  <span style={{ color: 'var(--text2)' }}>Career</span>
                  <span style={{ color: 'var(--gold)' }}>74%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: '74%', background: 'linear-gradient(90deg, var(--gold), var(--orange))' }} />
                </div>
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px', fontFamily: 'Space Grotesk, sans-serif' }}>
                  <span style={{ color: 'var(--text2)' }}>Health</span>
                  <span style={{ color: 'var(--green)' }}>91%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: '91%', background: 'linear-gradient(90deg, var(--green), #00CCAA)' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DesignSection;
