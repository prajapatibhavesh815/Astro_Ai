const TechStackSection = () => {
  return (
    <section id="techstack" style={{ maxWidth: '1200px', margin: '0 auto', padding: '100px 24px' }}>
      <div className="reveal">
        <div className="section-tag">✦ Technology Stack</div>
        <div className="section-title">
          Built With <span className="gold-accent">22 Technologies</span>
        </div>
        <div className="section-sub">
          Every tool chosen for performance, scalability, and developer experience. Production-ready stack for an Indian-market astrology app.
        </div>
      </div>

      <div className="tech-grid reveal">
        <div className="tech-item"><div className="tech-icon">⚛️</div><div><div className="tech-name">ReactJS 18</div><div className="tech-role">Frontend UI</div></div></div>
        <div className="tech-item"><div className="tech-icon">⚡</div><div><div className="tech-name">Vite 5</div><div className="tech-role">Build tool</div></div></div>
        <div className="tech-item"><div className="tech-icon">🟢</div><div><div className="tech-name">Node.js 20</div><div className="tech-role">Backend runtime</div></div></div>
        <div className="tech-item"><div className="tech-icon">🚂</div><div><div className="tech-name">Express.js 4</div><div className="tech-role">REST API</div></div></div>
        <div className="tech-item"><div className="tech-icon">🍃</div><div><div className="tech-name">MongoDB Atlas</div><div className="tech-role">Database</div></div></div>
        <div className="tech-item"><div className="tech-icon">⚡</div><div><div className="tech-name">Redis 7</div><div className="tech-role">Cache layer</div></div></div>
        <div className="tech-item"><div className="tech-icon">🤗</div><div><div className="tech-name">HuggingFace</div><div className="tech-role">Model training</div></div></div>
        <div className="tech-item"><div className="tech-icon">🐍</div><div><div className="tech-name">Python + FastAPI</div><div className="tech-role">AI serving</div></div></div>
        <div className="tech-item"><div className="tech-icon">🔭</div><div><div className="tech-name">Swiss Ephemeris</div><div className="tech-role">Astrology calc</div></div></div>
        <div className="tech-item"><div className="tech-icon">🎨</div><div><div className="tech-name">TailwindCSS</div><div className="tech-role">Styling</div></div></div>
        <div className="tech-item"><div className="tech-icon">🎬</div><div><div className="tech-name">Framer Motion</div><div className="tech-role">Reveal animations</div></div></div>
        <div className="tech-item"><div className="tech-icon">📊</div><div><div className="tech-name">D3.js</div><div className="tech-role">Kundli SVG charts</div></div></div>
        <div className="tech-item"><div className="tech-icon">🔐</div><div><div className="tech-name">JWT + Firebase</div><div className="tech-role">Authentication</div></div></div>
        <div className="tech-item"><div className="tech-icon">💳</div><div><div className="tech-name">Razorpay</div><div className="tech-role">Payments / UPI</div></div></div>
        <div className="tech-item"><div className="tech-icon">☁️</div><div><div className="tech-name">AWS EC2 + S3</div><div className="tech-role">Hosting</div></div></div>
        <div className="tech-item"><div className="tech-icon">▲</div><div><div className="tech-name">Vercel</div><div className="tech-role">Frontend deploy</div></div></div>
        <div className="tech-item"><div className="tech-icon">🔴</div><div><div className="tech-name">Redux Toolkit</div><div className="tech-role">State management</div></div></div>
        <div className="tech-item"><div className="tech-icon">🔄</div><div><div className="tech-name">React Query</div><div className="tech-role">Server state</div></div></div>
        <div className="tech-item"><div className="tech-icon">📱</div><div><div className="tech-name">React Native</div><div className="tech-role">Mobile app</div></div></div>
        <div className="tech-item"><div className="tech-icon">🧪</div><div><div className="tech-name">Playwright</div><div className="tech-role">E2E testing</div></div></div>
        <div className="tech-item"><div className="tech-icon">📧</div><div><div className="tech-name">SendGrid</div><div className="tech-role">Email service</div></div></div>
        <div className="tech-item"><div className="tech-icon">🔔</div><div><div className="tech-name">FCM</div><div className="tech-role">Push notifications</div></div></div>
      </div>
    </section>
  );
};

export default TechStackSection;
