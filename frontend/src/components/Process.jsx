import { PROCESS_STEPS } from '../lib/constants';

export default function Process() {
  return (
    <section className="section process" id="process">
      <div className="container">
        <div className="center-heading">
          <span className="section-label">Our Process</span>
          <h2 className="section-heading">
            From Your Idea to <span className="gradient-text">a Real Solution.</span>
          </h2>
          <p className="section-description">
            A clear process helps us understand what you need, plan the right approach, build your
            solution, and prepare it for use.
          </p>
        </div>

        <div className="process-grid">
          {PROCESS_STEPS.map((step) => (
            <article className="process-card" key={step.number}>
              <div className="process-number">{step.number}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
