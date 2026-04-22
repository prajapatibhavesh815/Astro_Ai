const ComponentsSection = () => {
  return (
    <section id="components" style={{ maxWidth: '1200px', margin: '0 auto', padding: '100px 24px 60px' }}>
      <div className="reveal">
        <div className="section-tag">✦ Reveal Scroll System</div>
        <div className="section-title">
          Scroll-Driven <span className="neon-accent">Animations</span>
        </div>
        <div className="section-sub">
          Every section on this page uses reveal-on-scroll animations. Built with Intersection Observer API and CSS transitions. No library needed — or use Framer Motion for more control.
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px' }}>
        <div className="glass-card reveal reveal-left reveal-delay-1">
          <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '12px', color: 'var(--cyan)', marginBottom: '8px' }}>FADE UP</div>
          <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '16px', fontWeight: 700, color: 'var(--text)', marginBottom: '6px' }}>
            Default Reveal
          </div>
          <div style={{ fontSize: '13px', color: 'var(--text2)' }}>
            .reveal class — opacity 0 to 1, translateY 60px to 0
          </div>
        </div>

        <div className="glass-card reveal reveal-delay-2">
          <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '12px', color: 'var(--gold)', marginBottom: '8px' }}>FADE LEFT</div>
          <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '16px', fontWeight: 700, color: 'var(--text)', marginBottom: '6px' }}>
            Left Slide
          </div>
          <div style={{ fontSize: '13px', color: 'var(--text2)' }}>
            .reveal-left — slides in from right side of screen
          </div>
        </div>

        <div className="glass-card reveal reveal-right reveal-delay-3">
          <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '12px', color: 'var(--pink)', marginBottom: '8px' }}>FADE RIGHT</div>
          <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '16px', fontWeight: 700, color: 'var(--text)', marginBottom: '6px' }}>
            Right Slide
          </div>
          <div style={{ fontSize: '13px', color: 'var(--text2)' }}>
            .reveal-right — slides in from left side of screen
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComponentsSection;
