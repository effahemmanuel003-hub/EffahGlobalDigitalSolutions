import { VALUES } from '../lib/constants';

export default function ValueStrip() {
  return (
    <section className="value-strip" aria-label="Our values">
      <div className="container value-grid">
        {VALUES.map((value) => (
          <div className="value-item" key={value.title}>
            <div className="value-symbol">{value.symbol}</div>
            <div>
              <div className="value-title">{value.title}</div>
              <div className="value-description">{value.description}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
