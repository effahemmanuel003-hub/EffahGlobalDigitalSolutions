const FEATURES = [
  { title: 'Purpose-Driven Design', description: 'Clear, useful digital experiences.' },
  { title: 'Practical Solutions', description: 'Technology built around real needs.' },
  { title: 'Responsive Experiences', description: 'Websites designed for different screens.' },
  { title: 'Room to Grow', description: 'Solutions designed with future improvements in mind.' },
];

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container about-grid">
        <div className="about-visual">
          <div className="about-panel">
            <div className="about-logo" style={{ background: 'transparent', boxShadow: 'none' }}>
              <img
                src="/logo.jpeg"
                alt="Effah Global Digital Solutions logo"
                width={100}
                height={100}
                style={{ borderRadius: 26, display: 'block' }}
              />
            </div>

            <div className="about-brand-name">Effah Global</div>
            <div className="about-brand-tagline">Technology • Creativity • Progress</div>

            <div className="about-bottom-card">
              <div className="about-bottom-icon">✦</div>
              <div>
                <strong>Your Vision. Our Digital Expertise.</strong>
                <span>Turning business challenges into practical solutions.</span>
              </div>
            </div>
          </div>
        </div>

        <div className="about-copy">
          <span className="section-label">About Effah Global</span>
          <h2 className="section-heading">
            Technology Should <span className="gradient-text">Work For You.</span>
          </h2>

          <p className="section-description">
            Effah Global is a growing digital solutions brand focused on helping businesses use
            technology practically and professionally.
          </p>
          <p className="section-description">
            From building business websites to developing inventory and point-of-sale systems, our
            goal is to create useful solutions that address real business needs and provide a
            foundation for future growth.
          </p>

          <div className="about-features">
            {FEATURES.map((feature) => (
              <div className="about-feature" key={feature.title}>
                <span className="check-icon">✓</span>
                <div>
                  <strong>{feature.title}</strong>
                  <span>{feature.description}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="about-actions">
            <a href="#portfolio" className="btn btn-primary">
              Explore Our Projects <span className="btn-arrow">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
