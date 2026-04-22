const MarqueeSection = () => {
  const predictions = [
    { sign: '♈ Aries', text: 'Mercury enters your 7th house — powerful day for new connections' },
    { sign: '♉ Taurus', text: 'Venus blesses your finances — excellent week for investments' },
    { sign: '♊ Gemini', text: 'Moon in Gemini amplifies your communication gifts today' },
    { sign: '♋ Cancer', text: 'Jupiter\'s benevolent gaze brings unexpected opportunities' },
    { sign: '♌ Leo', text: 'Sun in Aries trines your natal Sun — vitality is at its peak' },
    { sign: '♍ Virgo', text: 'Saturn rewards your recent hard work — recognition incoming' },
    { sign: '♎ Libra', text: 'Venus and Neptune align — deeply romantic energy today' },
  ];

  return (
    <div className="marquee-wrap bg-[var(--bg2)] border-t border-b border-[var(--border)] py-3 overflow-hidden whitespace-nowrap">
      <div className="marquee-track inline-block animate-[marquee_30s_linear_infinite]">
        {[...predictions, ...predictions].map((item, index) => (
          <span key={index} className="marquee-text font-['Space_Grotesk'] text-[13px] text-[var(--text2)] px-10">
            <span className="sign text-[var(--gold)]">{item.sign}</span>{' '}
            <span className="prediction text-[var(--text)]">{item.text}</span> &nbsp;✦&nbsp;
          </span>
        ))}
      </div>
    </div>
  );
};

export default MarqueeSection;
