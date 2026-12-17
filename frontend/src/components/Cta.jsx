export default function Cta() {
  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-panel">
          <div className="cta-content">
            <span className="section-label">Your Next Step Starts Here</span>
            <h2>
              Ready to Give Your Business a{' '}
              <span className="gradient-text">Digital Advantage?</span>
            </h2>
            <p>
              Whether you need a professional website, a business management system, or a solution
              to a specific challenge, let's talk about your idea.
            </p>
            <div className="cta-actions">
              <a href="#contact" className="btn btn-primary">
                Start a Conversation <span className="btn-arrow">↗</span>
              </a>
              <a href="#services" className="btn btn-outline">
                Explore Our Services
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
