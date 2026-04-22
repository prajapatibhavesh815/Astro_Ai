const ScreensSection = () => {
  return (
    <section id="screens" style={{ maxWidth: '1200px', margin: '0 auto', padding: '100px 24px' }}>
      <div className="reveal">
        <div className="section-tag">✦ All 9 Screens</div>
        <div className="section-title">
          Complete <span className="gold-accent">UI Architecture</span>
        </div>
        <div className="section-sub">
          Every screen documented with routes, components, UI elements, and API endpoints.
        </div>
      </div>

      <div className="screens-grid">
        {/* Screen 01 - Splash */}
        <div className="screen-card reveal reveal-delay-1">
          <div className="screen-preview">
            <div className="screen-label">Screen 01</div>
            <div className="screen-name">Splash / Onboarding</div>
            <div className="screen-route">/ → SplashScreen.jsx</div>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '12px' }}>
              <div style={{ fontSize: '56px', animation: 'spin-slow 8s linear infinite', display: 'inline-block' }}>✦</div>
              <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '20px', fontWeight: 900, color: 'var(--purple)', textShadow: '0 0 10px var(--purple)' }}>ASTROAI</div>
              <div style={{ fontSize: '11px', color: 'var(--text2)', fontFamily: 'Space Grotesk, sans-serif' }}>Ancient wisdom · Modern AI</div>
              <button className="btn-primary" style={{ fontSize: '11px', padding: '8px 20px', marginTop: '8px' }}>GET STARTED ✦</button>
            </div>
          </div>
          <div className="screen-info">
            <div className="screen-features">
              <span className="tag-pill tag-purple">Starfield Canvas</span>
              <span className="tag-pill tag-cyan">Orbit Animation</span>
              <span className="tag-pill tag-gold">Y2K Logo Glow</span>
              <span className="tag-pill tag-green">Theme Toggle</span>
              <span className="tag-pill tag-pink">Language Select</span>
            </div>
          </div>
        </div>

        {/* Screen 02 - Birth Details */}
        <div className="screen-card reveal reveal-delay-2">
          <div className="screen-preview">
            <div className="screen-label">Screen 02</div>
            <div className="screen-name">Birth Details Form</div>
            <div className="screen-route">/register → RegisterForm.jsx</div>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '8px' }}>
              <div style={{ fontSize: '11px', color: 'var(--text3)', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 600 }}>STEP 2 OF 3 — BIRTH DETAILS</div>
              <input className="demo-input" style={{ fontSize: '12px', padding: '8px 12px' }} placeholder="Date of Birth — 21 March 1995" readOnly />
              <input className="demo-input" style={{ fontSize: '12px', padding: '8px 12px' }} placeholder="Time of Birth — 08:30 AM" readOnly />
              <input className="demo-input" style={{ fontSize: '12px', padding: '8px 12px' }} placeholder="Place — Ahmedabad, Gujarat" readOnly />
              <div className="pill-group">
                <div className="pill active" style={{ fontSize: '11px', padding: '4px 12px' }}>Male</div>
                <div className="pill" style={{ fontSize: '11px', padding: '4px 12px' }}>Female</div>
                <div className="pill" style={{ fontSize: '11px', padding: '4px 12px' }}>Other</div>
              </div>
            </div>
          </div>
          <div className="screen-info">
            <div className="screen-features">
              <span className="tag-pill tag-purple">Multi-step Form</span>
              <span className="tag-pill tag-cyan">Google Places API</span>
              <span className="tag-pill tag-gold">Swiss Ephemeris</span>
              <span className="tag-pill tag-green">JWT Auth</span>
            </div>
          </div>
        </div>

        {/* Screen 03 - Dashboard */}
        <div className="screen-card reveal reveal-delay-3">
          <div className="screen-preview">
            <div className="screen-label">Screen 03</div>
            <div className="screen-name">Dashboard / Home</div>
            <div className="screen-route">/dashboard → Dashboard.jsx</div>
            <div style={{ flex: 1, marginTop: '8px' }}>
              <div style={{ background: 'rgba(123,47,190,0.1)', border: '1px solid var(--border)', borderRadius: '10px', padding: '12px', marginBottom: '10px' }}>
                <div style={{ fontSize: '28px', textAlign: 'center' }}>♈</div>
                <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '13px', fontWeight: 700, color: 'var(--text)', textAlign: 'center' }}>Rahul · Aries Rising</div>
                <div style={{ fontSize: '11px', color: 'var(--cyan)', textAlign: 'center', marginTop: '4px' }}>Mercury in your Lagna — powerful communication today</div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px' }}>
                <div style={{ background: 'var(--glass)', border: '1px solid var(--border)', borderRadius: '8px', padding: '8px', textAlign: 'center', fontSize: '18px' }}>🪐</div>
                <div style={{ background: 'var(--glass)', border: '1px solid var(--border)', borderRadius: '8px', padding: '8px', textAlign: 'center', fontSize: '18px' }}>🔮</div>
                <div style={{ background: 'var(--glass)', border: '1px solid var(--border)', borderRadius: '8px', padding: '8px', textAlign: 'center', fontSize: '18px' }}>❤️</div>
                <div style={{ background: 'var(--glass)', border: '1px solid var(--border)', borderRadius: '8px', padding: '8px', textAlign: 'center', fontSize: '18px' }}>💼</div>
                <div style={{ background: 'var(--glass)', border: '1px solid var(--border)', borderRadius: '8px', padding: '8px', textAlign: 'center', fontSize: '18px' }}>📚</div>
                <div style={{ background: 'var(--glass)', border: '1px solid var(--border)', borderRadius: '8px', padding: '8px', textAlign: 'center', fontSize: '18px' }}>💑</div>
              </div>
            </div>
          </div>
          <div className="screen-info">
            <div className="screen-features">
              <span className="tag-pill tag-purple">Hero Sign Card</span>
              <span className="tag-pill tag-cyan">9-Feature Grid</span>
              <span className="tag-pill tag-gold">Energy Bars</span>
              <span className="tag-pill tag-green">Redux State</span>
            </div>
          </div>
        </div>

        {/* Screen 04 - Kundli */}
        <div className="screen-card reveal reveal-delay-1">
          <div className="screen-preview">
            <div className="screen-label">Screen 04</div>
            <div className="screen-name">Kundli / Birth Chart</div>
            <div className="screen-route">/kundli → KundliPage.jsx</div>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '12px' }}>
              <div className="kundli-mini">
                <div className="k-cell">12<br /><span className="k-planet">Pisces</span></div>
                <div className="k-cell">1 Asc<br /><span className="k-planet">♈ Su,Me</span></div>
                <div className="k-cell">2<br /><span className="k-planet">♉ Ve</span></div>
                <div className="k-cell">3<br /><span className="k-planet">♊</span></div>
                <div className="k-cell">11<br /><span className="k-planet">♒</span></div>
                <div className="k-cell center">Rahul<br /><span style={{ fontSize: '9px', color: 'var(--text2)' }}>21 Mar 1995</span></div>
                <div className="k-cell">4<br /><span className="k-planet">♋ Mo</span></div>
                <div className="k-cell">10<br /><span className="k-planet">♑ Sa</span></div>
                <div className="k-cell">9<br /><span className="k-planet">♐ Ju</span></div>
                <div className="k-cell">8<br /><span className="k-planet">♏</span></div>
                <div className="k-cell">7<br /><span className="k-planet">♎</span></div>
                <div className="k-cell">6<br /><span className="k-planet">♍ Ma</span></div>
              </div>
            </div>
          </div>
          <div className="screen-info">
            <div className="screen-features">
              <span className="tag-pill tag-purple">D3.js SVG Chart</span>
              <span className="tag-pill tag-cyan">Planets Table</span>
              <span className="tag-pill tag-gold">Yoga Badges</span>
              <span className="tag-pill tag-pink">Dasha Timeline</span>
              <span className="tag-pill tag-green">PDF Export</span>
            </div>
          </div>
        </div>

        {/* Screen 05 - Horoscope */}
        <div className="screen-card reveal reveal-delay-2">
          <div className="screen-preview">
            <div className="screen-label">Screen 05</div>
            <div className="screen-name">Daily Horoscope</div>
            <div className="screen-route">/horoscope → HoroscopePage.jsx</div>
            <div style={{ flex: 1, marginTop: '8px' }}>
              <div className="signs-strip" style={{ paddingBottom: '4px' }}>
                <div className="sign-btn active"><span className="sign-emoji">♈</span><span className="sign-name">Aries</span></div>
                <div className="sign-btn"><span className="sign-emoji">♉</span><span className="sign-name">Taurus</span></div>
                <div className="sign-btn"><span className="sign-emoji">♊</span><span className="sign-name">Gemini</span></div>
                <div className="sign-btn"><span className="sign-emoji">♋</span><span className="sign-name">Cancer</span></div>
              </div>
              <div style={{ background: 'rgba(123,47,190,0.1)', border: '1px solid var(--border)', borderRadius: '10px', padding: '12px', marginTop: '8px' }}>
                <div style={{ fontSize: '13px', fontWeight: 700, fontFamily: 'Space Grotesk, sans-serif', color: 'var(--purple)', marginBottom: '6px' }}>♈ Aries — Today</div>
                <div style={{ fontSize: '11px', color: 'var(--text2)', lineHeight: 1.6 }}>Mercury's alignment with your Lagna brings clarity of thought. A new opportunity may arrive through a friend or colleague today...</div>
                <div style={{ display: 'flex', gap: '12px', marginTop: '10px', fontSize: '10px' }}>
                  <div><span style={{ color: 'var(--gold)', fontWeight: 700 }}>Lucky Color</span><br /><span style={{ color: 'var(--text2)' }}>Golden Yellow</span></div>
                  <div><span style={{ color: 'var(--gold)', fontWeight: 700 }}>Number</span><br /><span style={{ color: 'var(--text2)' }}>3, 9</span></div>
                </div>
              </div>
            </div>
          </div>
          <div className="screen-info">
            <div className="screen-features">
              <span className="tag-pill tag-purple">12 Sign Selector</span>
              <span className="tag-pill tag-cyan">AI Generated</span>
              <span className="tag-pill tag-gold">Redis Cached 24h</span>
              <span className="tag-pill tag-green">Weekly/Monthly</span>
            </div>
          </div>
        </div>

        {/* Screen 06 - Chat */}
        <div className="screen-card reveal reveal-delay-3">
          <div className="screen-preview">
            <div className="screen-label">Screen 06</div>
            <div className="screen-name">AI Astrology Chat</div>
            <div className="screen-route">/chat/:topic → ChatPage.jsx</div>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '8px' }}>
              <div className="chat-demo">
                <div className="msg-ai">🌟 Hello! Based on your Aries Lagna and Moon in Cancer, your career outlook for 2026 is very promising. Jupiter's transit activates your 10th house...</div>
                <div className="msg-user">When is the best time for a job switch?</div>
                <div className="msg-ai">Saturn completes its transit in June 2026 — after that, Jupiter aspects your 10th house lord. July–September 2026 is your ideal window. ✦</div>
              </div>
            </div>
          </div>
          <div className="screen-info">
            <div className="screen-features">
              <span className="tag-pill tag-purple">Custom AI Model</span>
              <span className="tag-pill tag-cyan">SSE Streaming</span>
              <span className="tag-pill tag-gold">7 Chat Topics</span>
              <span className="tag-pill tag-pink">Voice Input</span>
            </div>
          </div>
        </div>

        {/* Screen 07 - Compatibility */}
        <div className="screen-card reveal reveal-delay-1">
          <div className="screen-preview">
            <div className="screen-label">Screen 07</div>
            <div className="screen-name">Compatibility Check</div>
            <div className="screen-route">/compatibility → CompatibilityPage.jsx</div>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', marginTop: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '32px' }}>♈</div>
                  <div style={{ fontSize: '11px', color: 'var(--text2)', fontFamily: 'Space Grotesk, sans-serif' }}>Rahul</div>
                </div>
                <div style={{ fontSize: '20px', color: 'var(--pink)' }}>♥</div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '32px' }}>♋</div>
                  <div style={{ fontSize: '11px', color: 'var(--text2)', fontFamily: 'Space Grotesk, sans-serif' }}>Priya</div>
                </div>
              </div>
              <div className="compat-dial">
                <svg width="140" height="140" viewBox="0 0 140 140">
                  <circle className="compat-circle" cx="70" cy="70" r="54" />
                  <circle className="compat-progress" cx="70" cy="70" r="54" />
                </svg>
                <div className="compat-text">
                  <div className="compat-pct">78%</div>
                  <div className="compat-label">MATCH</div>
                </div>
              </div>
            </div>
          </div>
          <div className="screen-info">
            <div className="screen-features">
              <span className="tag-pill tag-purple">Ashtakoot Milan</span>
              <span className="tag-pill tag-cyan">36 Guna Score</span>
              <span className="tag-pill tag-pink">Animated Dial</span>
              <span className="tag-pill tag-gold">Dosha Check</span>
            </div>
          </div>
        </div>

        {/* Screen 08 - Panchang */}
        <div className="screen-card reveal reveal-delay-2">
          <div className="screen-preview">
            <div className="screen-label">Screen 08</div>
            <div className="screen-name">Panchang & Muhurat</div>
            <div className="screen-route">/panchang → PanchangPage.jsx</div>
            <div style={{ flex: 1, marginTop: '8px' }}>
              <div style={{ fontSize: '13px', fontWeight: 700, fontFamily: 'Space Grotesk, sans-serif', color: 'var(--text)', marginBottom: '10px' }}>April 10, 2026 · Ahmedabad</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', marginBottom: '10px' }}>
                <div style={{ background: 'var(--glass)', border: '1px solid var(--border)', borderRadius: '8px', padding: '8px' }}>
                  <div style={{ fontSize: '10px', color: 'var(--text2)' }}>Tithi</div>
                  <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text)', fontFamily: 'Space Grotesk, sans-serif' }}>Dwadashi</div>
                </div>
                <div style={{ background: 'var(--glass)', border: '1px solid var(--border)', borderRadius: '8px', padding: '8px' }}>
                  <div style={{ fontSize: '10px', color: 'var(--text2)' }}>Nakshatra</div>
                  <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text)', fontFamily: 'Space Grotesk, sans-serif' }}>Uttara Phal.</div>
                </div>
                <div style={{ background: 'var(--glass)', border: '1px solid var(--border)', borderRadius: '8px', padding: '8px' }}>
                  <div style={{ fontSize: '10px', color: 'var(--text2)' }}>Sunrise</div>
                  <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--gold)', fontFamily: 'Space Grotesk, sans-serif' }}>6:15 AM</div>
                </div>
                <div style={{ background: 'rgba(255,0,0,0.07)', border: '1px solid rgba(255,0,0,0.2)', borderRadius: '8px', padding: '8px' }}>
                  <div style={{ fontSize: '10px', color: 'var(--text2)' }}>Rahu Kaal</div>
                  <div style={{ fontSize: '11px', fontWeight: 600, color: '#FF6B6B', fontFamily: 'Space Grotesk, sans-serif' }}>10:30–12:00</div>
                </div>
              </div>
              <div style={{ background: 'rgba(0,255,159,0.08)', border: '1px solid rgba(0,255,159,0.2)', borderRadius: '8px', padding: '8px' }}>
                <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--green)', fontFamily: 'Space Grotesk, sans-serif' }}>✓ Abhijit Muhurat</div>
                <div style={{ fontSize: '10px', color: 'var(--text2)' }}>11:51 AM – 12:42 PM</div>
              </div>
            </div>
          </div>
          <div className="screen-info">
            <div className="screen-features">
              <span className="tag-pill tag-purple">Location-Aware</span>
              <span className="tag-pill tag-cyan">Muhurat Finder</span>
              <span className="tag-pill tag-gold">Festivals List</span>
              <span className="tag-pill tag-green">Swiss Ephemeris</span>
            </div>
          </div>
        </div>

        {/* Screen 09 - Profile */}
        <div className="screen-card reveal reveal-delay-3">
          <div className="screen-preview">
            <div className="screen-label">Screen 09</div>
            <div className="screen-name">User Profile</div>
            <div className="screen-route">/profile → ProfilePage.jsx</div>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', marginTop: '8px' }}>
              <div style={{ width: '60px', height: '60px', borderRadius: '50%', border: '2px solid var(--purple)', background: 'rgba(123,47,190,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', boxShadow: 'var(--glow)' }}>♈</div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '15px', fontWeight: 700, color: 'var(--text)' }}>Rahul Sharma</div>
                <div style={{ fontSize: '11px', color: 'var(--text2)' }}>Aries Sun · Cancer Moon · Aries Rising</div>
              </div>
              <div style={{ width: '100%', background: 'rgba(255,215,0,0.08)', border: '1px solid rgba(255,215,0,0.2)', borderRadius: '8px', padding: '10px', textAlign: 'center' }}>
                <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--gold)', fontFamily: 'Space Grotesk, sans-serif' }}>✦ FREE PLAN</div>
                <div style={{ fontSize: '10px', color: 'var(--text2)', marginTop: '2px' }}>Upgrade to Premium for ₹499/yr</div>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <div className="tag-pill tag-purple">5 msgs/day</div>
                <div className="tag-pill tag-cyan">1 Kundli</div>
              </div>
            </div>
          </div>
          <div className="screen-info">
            <div className="screen-features">
              <span className="tag-pill tag-purple">Multi-Profile</span>
              <span className="tag-pill tag-cyan">Razorpay Sub</span>
              <span className="tag-pill tag-gold">Saved Reports</span>
              <span className="tag-pill tag-green">Settings Panel</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScreensSection;
