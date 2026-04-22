const Footer = () => {
  const footerLinks = [
    'Features',
    'Screens',
    'Design System',
    'Model Training',
    'Tech Stack',
    'Documentation',
  ];

  return (
    <footer className="bg-[var(--bg2)] border-t border-[var(--border)] py-[60px] px-6 text-center">
      <div className="footer-logo font-['Orbitron'] text-[28px] font-black text-[var(--purple)] mb-3">
        ASTRO<span className="text-[var(--gold)]">AI</span>
      </div>
      
      <div className="footer-sub text-sm text-[var(--text2)] mb-8 font-['Space_Grotesk']">
        Ancient Vedic wisdom · Custom AI · Y2K Interface
      </div>
      
      <div className="footer-links flex justify-center gap-6 flex-wrap mb-8">
        {footerLinks.map((link) => (
          <div
            key={link}
            className="footer-link text-[13px] text-[var(--text3)] cursor-pointer font-['Space_Grotesk'] transition-colors duration-200 hover:text-[var(--purple)]"
          >
            {link}
          </div>
        ))}
      </div>
      
      <div className="footer-copy text-xs text-[var(--text3)] font-['Space_Grotesk']">
        ✦ AstroAI v2.0 · ReactJS + Node.js + Custom AI Model · 2026 ✦
      </div>
    </footer>
  );
};

export default Footer;
