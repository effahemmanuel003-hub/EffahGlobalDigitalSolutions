import { SERVICES } from '../lib/constants';

export default function Services() {
  return (
    <section className="section services" id="services">
      <div className="container">
        <div className="section-top">
          <div>
            <span className="section-label">What We Do</span>
            <h2 className="section-heading">
              Digital Solutions That <span className="gradient-text">Move You Forward.</span>
            </h2>
          </div>
          <p className="section-description">
            Every business has different needs. We create practical digital solutions that help
            businesses establish their presence, manage operations, and serve their customers more
            effectively.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES.map((service) => (
            <article className="service-card" key={service.title}>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a href="#contact" className="service-link">
                {service.linkText} <span>→</span>
              </a>
            </article>
          ))}
        </div>

        <div className="services-footer">
          <a href="#contact" className="btn btn-outline">
            Let's Discuss Your Business <span className="btn-arrow">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
