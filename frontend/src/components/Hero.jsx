const CHART_BARS = [35, 55, 43, 75, 58, 88, 70, 100];

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-layout">
        <div className="hero-copy">
          <div className="hero-badge">
            <span className="hero-badge-icon">✦</span>
            Technology. Creativity. Growth.
          </div>

          <h1>
            We Turn Your <span className="gradient-text">Business Ideas</span> Into Digital
            Success.
          </h1>

          <p className="hero-description">
            Welcome to Effah Global. We help businesses move forward with professional websites,
            intelligent business systems, and practical digital solutions designed to make everyday
            work easier.
          </p>

          <div className="hero-actions">
            <a href="#services" className="btn btn-primary">
              Explore Our Services <span className="btn-arrow">↗</span>
            </a>
            <a href="#portfolio" className="btn btn-outline">
              Discover Our Work <span className="btn-arrow">→</span>
            </a>
          </div>

          <div className="hero-trust">
            <div className="trust-icons" aria-hidden="true">
              <span>W</span>
              <span>S</span>
              <span>D</span>
            </div>
            <div className="trust-text">
              <strong>Ideas into solutions.</strong>
              <br />
              Technology built around your business.
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="dashboard">
            <div className="dashboard-top">
              <div>
                <div className="dashboard-heading">The Digital Advantage</div>
                <div className="dashboard-subheading">Smarter ways to run your business</div>
              </div>
              <div className="dashboard-status">
                <span></span>
                Innovation
              </div>
            </div>

            <div className="dashboard-main">
              <div className="metric-card metric-blue">
                <div className="metric-icon">⌘</div>
                <div className="metric-label">Web Development</div>
                <div className="metric-value">Online Presence</div>
              </div>
              <div className="metric-card metric-green">
                <div className="metric-icon">▦</div>
                <div className="metric-label">Business Systems</div>
                <div className="metric-value">Smarter Operations</div>
              </div>
              <div className="metric-card metric-purple">
                <div className="metric-icon">◇</div>
                <div className="metric-label">Digital Strategy</div>
                <div className="metric-value">Better Decisions</div>
              </div>
              <div className="metric-card metric-gold">
                <div className="metric-icon">↗</div>
                <div className="metric-label">Business Growth</div>
                <div className="metric-value">New Opportunities</div>
              </div>
            </div>

            <div className="dashboard-bottom">
              <div className="dashboard-bottom-header">
                <span>Building Your Digital Future</span>
                <span>Let's Begin ↗</span>
              </div>
              <div className="chart" aria-hidden="true">
                {CHART_BARS.map((height, i) => (
                  <div key={i} className="chart-bar" style={{ '--height': `${height}%` }}></div>
                ))}
              </div>
            </div>
          </div>

          <div className="floating-card floating-top">
            <div className="floating-card-title">Our Approach</div>
            <div className="floating-card-value">
              <span className="floating-card-icon">✦</span>
              Built Around You
            </div>
          </div>

          <div className="floating-card floating-bottom">
            <div className="floating-card-title">Our Commitment</div>
            <div className="floating-card-value">
              <span className="floating-card-icon">✓</span>
              Practical Solutions
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
