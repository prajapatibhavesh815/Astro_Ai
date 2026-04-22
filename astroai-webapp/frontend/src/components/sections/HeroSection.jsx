import { useEffect, useRef } from 'react';
import RevealOnScroll from '../common/RevealOnScroll';

const HeroSection = () => {
  const statsRef = useRef(null);

  useEffect(() => {
    const animateCount = (el, target) => {
      let current = 0;
      const step = target / 40;
      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        el.textContent = Math.floor(current);
      }, 40);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const targets = entry.target.querySelectorAll('[data-count]');
            targets.forEach((el) =>
              animateCount(el, parseInt(el.getAttribute('data-count')))
            );
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="text-center pt-[160px] pb-[100px] relative">
      {/* Orbit Rings */}
      <div className="orbit-ring absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-[var(--border)] animate-[spin-slow_30s_linear_infinite] pointer-events-none">
        <div className="orbit-dot absolute -top-[6px] left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[var(--gold)] shadow-[var(--glow-gold)]" />
      </div>
      <div className="orbit-ring absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full border border-[var(--border)] animate-[spin-slow_20s_linear_infinite] [animation-direction:reverse] pointer-events-none">
        <div className="orbit-dot absolute -top-[6px] left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[var(--cyan)] shadow-[var(--glow-cyan)]" />
      </div>

      <RevealOnScroll>
        <div className="hero-tag inline-block text-[11px] font-['Space_Grotesk'] font-bold tracking-[4px] uppercase text-[var(--gold)] border border-[var(--border2)] px-4 py-1 rounded-[20px] mb-6 bg-[rgba(255,215,0,0.05)]">
          ✦ Vedic AI · Y2K Interface · Custom Model ✦
        </div>
      </RevealOnScroll>

      <RevealOnScroll delay={1}>
        <h1 className="hero-title font-['Orbitron'] text-[clamp(48px,8vw,96px)] font-black leading-none text-[var(--text)] mb-4">
          <span className="glow text-[var(--purple)] [text-shadow:0_0_30px_var(--purple),0_0_60px_rgba(123,47,190,0.5)]">
            ASTRO
          </span>
          <span className="gold-txt text-[var(--gold)] [text-shadow:0_0_20px_var(--gold)]">
            AI
          </span>
        </h1>
      </RevealOnScroll>

      <RevealOnScroll delay={2}>
        <p className="hero-sub text-lg text-[var(--text2)] max-w-[580px] mx-auto mb-10 leading-[1.7] font-['Space_Grotesk']">
          Ancient Vedic wisdom meets modern artificial intelligence. Your personal cosmic guide — powered by a custom-trained language model, no API key needed.
        </p>
      </RevealOnScroll>

      <RevealOnScroll delay={3}>
        <div className="btn-group flex gap-4 justify-center flex-wrap">
          <button
            onClick={() => scrollToSection('#screens')}
            className="btn-primary font-['Orbitron'] text-sm font-bold tracking-[2px] px-8 py-[14px] rounded bg-[var(--purple)] text-white border-2 border-[var(--purple)] cursor-pointer transition-all duration-[350ms] shadow-[var(--glow),inset_0_0_20px_rgba(255,255,255,0.05)] relative overflow-hidden hover:bg-[var(--purple2)] hover:shadow-[0_0_40px_rgba(123,47,190,0.8),inset_0_0_30px_rgba(255,255,255,0.1)] hover:-translate-y-[2px] before:content-[''] before:absolute before:top-0 before:-left-full before:w-full before:h-full before:bg-gradient-to-r before:from-transparent before:via-[rgba(255,255,255,0.1)] before:to-transparent before:transition-[left] before:duration-500 hover:before:left-full"
          >
            EXPLORE SCREENS
          </button>
          <button
            onClick={() => scrollToSection('#model')}
            className="btn-secondary font-['Orbitron'] text-sm font-bold tracking-[2px] px-8 py-[14px] rounded bg-transparent text-[var(--gold)] border-2 border-[var(--gold)] cursor-pointer transition-all duration-[350ms] hover:bg-[rgba(255,215,0,0.1)] hover:shadow-[var(--glow-gold)] hover:-translate-y-[2px]"
          >
            MODEL TRAINING ✦
          </button>
        </div>
      </RevealOnScroll>

      <div ref={statsRef} className="stats-row grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-5 mt-12">
        <RevealOnScroll delay={4}>
          <div className="stat-item text-center p-5 border border-[var(--border)] rounded-xl bg-[var(--glass)]">
            <div className="stat-num font-['Orbitron'] text-4xl font-black text-[var(--purple)] leading-none" data-count="9">
              0
            </div>
            <div className="stat-label text-[13px] text-[var(--text2)] mt-[6px] font-['Space_Grotesk']">
              App Screens
            </div>
          </div>
        </RevealOnScroll>
        <RevealOnScroll delay={4}>
          <div className="stat-item text-center p-5 border border-[var(--border)] rounded-xl bg-[var(--glass)]">
            <div className="stat-num font-['Orbitron'] text-4xl font-black text-[var(--purple)] leading-none" data-count="12">
              0
            </div>
            <div className="stat-label text-[13px] text-[var(--text2)] mt-[6px] font-['Space_Grotesk']">
              Zodiac Signs
            </div>
          </div>
        </RevealOnScroll>
        <RevealOnScroll delay={4}>
          <div className="stat-item text-center p-5 border border-[var(--border)] rounded-xl bg-[var(--glass)]">
            <div className="stat-num font-['Orbitron'] text-4xl font-black text-[var(--purple)] leading-none" data-count="7">
              0
            </div>
            <div className="stat-label text-[13px] text-[var(--text2)] mt-[6px] font-['Space_Grotesk']">
              AI Chat Topics
            </div>
          </div>
        </RevealOnScroll>
        <RevealOnScroll delay={4}>
          <div className="stat-item text-center p-5 border border-[var(--border)] rounded-xl bg-[var(--glass)]">
            <div className="stat-num font-['Orbitron'] text-4xl font-black text-[var(--purple)] leading-none" data-count="50">
              0
            </div>
            <div className="stat-label text-[13px] text-[var(--text2)] mt-[6px] font-['Space_Grotesk']">
              K+ Training Examples
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};

export default HeroSection;
