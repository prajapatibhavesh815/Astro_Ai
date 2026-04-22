const FeaturesSection = () => {
  const features = [
    {
      icon: '🪐',
      title: 'Kundli / Birth Chart',
      desc: 'North & South Indian SVG charts. Planetary positions, yogas, doshas, and Vimshottari Dasha timeline with D3.js rendering.',
    },
    {
      icon: '🔮',
      title: 'Daily Horoscope',
      desc: 'AI-generated personalized horoscopes for all 12 signs. Daily, weekly, monthly, and yearly — cached in Redis for performance.',
    },
    {
      icon: '🤖',
      title: 'AI Astro Chat',
      desc: 'Custom-trained Mistral 7B model answers questions about love, career, health, education, remedies — based on your actual birth chart.',
    },
    {
      icon: '💑',
      title: 'Kundli Milan',
      desc: 'Full Ashtakoot compatibility check with 36 Guna scoring. Dosha detection, compatibility percentage, and AI analysis report.',
    },
    {
      icon: '📿',
      title: 'Panchang & Muhurat',
      desc: 'Location-aware daily Panchang. Tithi, Nakshatra, Yoga, Karana. Auspicious Muhurat finder for marriage, travel, business.',
    },
    {
      icon: '💎',
      title: 'Remedies & Gemstones',
      desc: 'Chart-based gemstone recommendations, mantras, and Vedic remedies. Personalized to your weak planets and active Dasha.',
    },
  ];

  return (
    <section id="features" className="max-w-[1200px] mx-auto py-[100px] px-6">
      <div className="reveal">
        <div className="section-tag">✦ Core Features</div>
        <div className="section-title">
          Everything Your <span className="neon-accent">Cosmic Self</span> Needs
        </div>
        <div className="section-sub">
          Nine powerful screens. One AI that knows your chart. Built with ReactJS, Node.js, and a custom-trained Vedic astrology model.
        </div>
      </div>

      <div className="features-grid">
        {features.map((feature, index) => (
          <div
            key={index}
            className={`glass-card reveal reveal-delay-${(index % 3) + 1}`}
          >
            <span className="card-icon">{feature.icon}</span>
            <div className="card-title">{feature.title}</div>
            <div className="card-desc">{feature.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;
