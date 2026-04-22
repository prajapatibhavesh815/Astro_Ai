import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import StarfieldCanvas from '../components/common/StarfieldCanvas';
import HeroSection from '../components/sections/HeroSection';
import MarqueeSection from '../components/sections/MarqueeSection';
import Divider from '../components/common/Divider';

const LandingPage = () => {
  return (
    <>
      <StarfieldCanvas />
      
      {/* Scanlines effect */}
      <div className="scanlines fixed top-0 left-0 right-0 bottom-0 z-[1] pointer-events-none bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,0,0,0.025)_2px,rgba(0,0,0,0.025)_4px)] [.light_&]:hidden" />
      
      <div className="app relative z-[2]">
        <Navbar />
        
        <HeroSection />
        
        <MarqueeSection />
        
        {/* Features Section */}
        <section id="features" className="max-w-[1200px] mx-auto py-[100px] px-6">
          <div className="reveal">
            <div className="section-tag text-[11px] font-['Space_Grotesk'] font-bold tracking-[4px] uppercase text-[var(--cyan)] mb-3">
              ✦ Core Features
            </div>
            <div className="section-title font-['Orbitron'] text-[clamp(28px,4vw,42px)] font-black text-[var(--text)] mb-4 leading-tight">
              Everything Your <span className="neon-accent text-[var(--cyan)] [text-shadow:0_0_10px_var(--cyan),0_0_20px_rgba(0,212,255,0.5)]">Cosmic Self</span> Needs
            </div>
            <div className="section-sub text-base text-[var(--text2)] max-w-[560px] leading-[1.7] mb-12 font-['Space_Grotesk']">
              Nine powerful screens. One AI that knows your chart. Built with ReactJS, Node.js, and a custom-trained Vedic astrology model.
            </div>
          </div>
          
          <div className="features-grid grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6">
            {[
              { icon: '🪐', title: 'Kundli / Birth Chart', desc: 'North & South Indian SVG charts. Planetary positions, yogas, doshas, and Vimshottari Dasha timeline with D3.js rendering.' },
              { icon: '🔮', title: 'Daily Horoscope', desc: 'AI-generated personalized horoscopes for all 12 signs. Daily, weekly, monthly, and yearly — cached in Redis for performance.' },
              { icon: '🤖', title: 'AI Astro Chat', desc: 'Custom-trained Mistral 7B model answers questions about love, career, health, education, remedies — based on your actual birth chart.' },
              { icon: '💑', title: 'Kundli Milan', desc: 'Full Ashtakoot compatibility check with 36 Guna scoring. Dosha detection, compatibility percentage, and AI analysis report.' },
              { icon: '📿', title: 'Panchang & Muhurat', desc: 'Location-aware daily Panchang. Tithi, Nakshatra, Yoga, Karana. Auspicious Muhurat finder for marriage, travel, business.' },
              { icon: '💎', title: 'Remedies & Gemstones', desc: 'Chart-based gemstone recommendations, mantras, and Vedic remedies. Personalized to your weak planets and active Dasha.' },
            ].map((feature, index) => (
              <div key={index} className="glass-card bg-[var(--card-bg)] backdrop-blur-[20px] border border-[var(--border)] rounded-2xl p-7 transition-all duration-[350ms] relative overflow-hidden before:content-[''] before:absolute before:top-0 before:left-0 before:right-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-[var(--purple)] before:to-transparent before:opacity-60 hover:border-[var(--purple)] hover:shadow-[var(--glow)] hover:-translate-y-1 reveal reveal-delay-1">
                <span className="card-icon text-4xl mb-4 block">{feature.icon}</span>
                <div className="card-title font-['Space_Grotesk'] text-lg font-bold text-[var(--text)] mb-2">
                  {feature.title}
                </div>
                <div className="card-desc text-sm text-[var(--text2)] leading-[1.6]">
                  {feature.desc}
                </div>
              </div>
            ))}
          </div>
        </section>
        
        <Divider />
        
        {/* Placeholder sections - you can expand these */}
        <section id="screens" className="max-w-[1200px] mx-auto py-[100px] px-6">
          <div className="text-center">
            <div className="section-tag text-[11px] font-['Space_Grotesk'] font-bold tracking-[4px] uppercase text-[var(--cyan)] mb-3">
              ✦ All 9 Screens
            </div>
            <div className="section-title font-['Orbitron'] text-[clamp(28px,4vw,42px)] font-black text-[var(--text)] mb-4">
              Complete <span className="gold-accent text-[var(--gold)] [text-shadow:0_0_10px_var(--gold)]">UI Architecture</span>
            </div>
            <div className="section-sub text-base text-[var(--text2)] max-w-[560px] mx-auto leading-[1.7] mb-12 font-['Space_Grotesk']">
              Every screen documented with routes, components, UI elements, and API endpoints.
            </div>
          </div>
        </section>
        
        <Divider />
        
        <section id="design" className="max-w-[1200px] mx-auto py-[100px] px-6">
          <div className="text-center mb-12">
            <div className="section-tag text-[11px] font-['Space_Grotesk'] font-bold tracking-[4px] uppercase text-[var(--cyan)] mb-3">
              ✦ Design System
            </div>
            <div className="section-title font-['Orbitron'] text-[clamp(28px,4vw,42px)] font-black text-[var(--text)] mb-4">
              Y2K Retro + <span className="neon-accent text-[var(--cyan)] [text-shadow:0_0_10px_var(--cyan),0_0_20px_rgba(0,212,255,0.5)]">Cosmic</span> Theme
            </div>
          </div>
        </section>
        
        <Divider />
        
        <section id="model" className="max-w-[1200px] mx-auto py-[100px] px-6">
          <div className="text-center mb-12">
            <div className="section-tag text-[11px] font-['Space_Grotesk'] font-bold tracking-[4px] uppercase text-[var(--cyan)] mb-3">
              ✦ Custom AI Model
            </div>
            <div className="section-title font-['Orbitron'] text-[clamp(28px,4vw,42px)] font-black text-[var(--text)] mb-4">
              Train Your Own <span className="purple-accent text-[var(--purple)] [text-shadow:0_0_10px_var(--purple)]">AstroAI Model</span>
            </div>
          </div>
        </section>
        
        <Divider />
        
        <section id="techstack" className="max-w-[1200px] mx-auto py-[100px] px-6">
          <div className="text-center mb-12">
            <div className="section-tag text-[11px] font-['Space_Grotesk'] font-bold tracking-[4px] uppercase text-[var(--cyan)] mb-3">
              ✦ Technology Stack
            </div>
            <div className="section-title font-['Orbitron'] text-[clamp(28px,4vw,42px)] font-black text-[var(--text)] mb-4">
              Built With <span className="gold-accent text-[var(--gold)] [text-shadow:0_0_10px_var(--gold)]">22 Technologies</span>
            </div>
          </div>
        </section>
        
        <Divider />
        
        <section id="components" className="max-w-[1200px] mx-auto py-[100px] px-6">
          <div className="text-center mb-12">
            <div className="section-tag text-[11px] font-['Space_Grotesk'] font-bold tracking-[4px] uppercase text-[var(--cyan)] mb-3">
              ✦ Reveal Scroll System
            </div>
            <div className="section-title font-['Orbitron'] text-[clamp(28px,4vw,42px)] font-black text-[var(--text)] mb-4">
              Scroll-Driven <span className="neon-accent text-[var(--cyan)] [text-shadow:0_0_10px_var(--cyan),0_0_20px_rgba(0,212,255,0.5)]">Animations</span>
            </div>
          </div>
        </section>
        
        <Footer />
      </div>
    </>
  );
};

export default LandingPage;
