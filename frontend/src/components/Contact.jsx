import { useState } from 'react';
import { BUSINESS, SERVICE_OPTIONS, buildWhatsAppUrl } from '../lib/constants';
import { apiPost } from '../lib/api';

const EMPTY = { name: '', phone: '', email: '', service: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState('');

  function update(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.service || !form.message.trim()) {
      setError('Please complete all required fields before continuing.');
      return;
    }
    setError('');
    const inquiry = [
      'Hello Effah Global!',
      '',
      'I would like to discuss a project.',
      '',
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Email: ${form.email.trim() || 'Not provided'}`,
      `Service: ${form.service}`,
      '',
      'Project details:',
      form.message.trim(),
    ].join('\n');

    // Save the inquiry to the backend (appears in the admin Inbox + sends email).
    apiPost('/messages', {
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      service: form.service,
      message: form.message.trim(),
    }).catch(() => {
      /* backend offline — still open WhatsApp below */
    });

    window.open(buildWhatsAppUrl(BUSINESS.whatsapp, inquiry), '_blank', 'noopener,noreferrer');
  }

  return (
    <section className="section contact" id="contact">
      <div className="container contact-grid">
        <div className="contact-copy">
          <span className="section-label">Contact Effah Global</span>
          <h2 className="section-heading">
            Let's Talk About <span className="gradient-text">Your Idea.</span>
          </h2>
          <p className="section-description">
            Tell us about your business, your goals, or the challenge you want to solve. We can
            discuss the right digital solution for your needs.
          </p>

          <div className="contact-detail">
            <div className="contact-detail-icon">✉</div>
            <div>
              <strong>Email Us</strong>
              <span>
                <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
              </span>
            </div>
          </div>

          <div className="contact-detail">
            <div className="contact-detail-icon">☎</div>
            <div>
              <strong>Phone & WhatsApp</strong>
              <span>Connect with us to discuss your project.</span>
            </div>
          </div>

          <div className="contact-detail">
            <div className="contact-detail-icon">⌖</div>
            <div>
              <strong>Location</strong>
              <span>{BUSINESS.location}</span>
            </div>
          </div>
        </div>

        <form className="contact-form" id="contactForm" onSubmit={handleSubmit} noValidate>
          <h3 className="form-heading">Tell Us About Your Project</h3>
          <p className="form-description">Complete the details below to prepare your inquiry.</p>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="clientName">Your Name</label>
              <input
                type="text"
                id="clientName"
                name="name"
                placeholder="Enter your name"
                autoComplete="name"
                value={form.name}
                onChange={update('name')}
              />
            </div>
            <div className="form-group">
              <label htmlFor="clientPhone">Phone Number</label>
              <input
                type="tel"
                id="clientPhone"
                name="phone"
                placeholder="Your phone number"
                autoComplete="tel"
                value={form.phone}
                onChange={update('phone')}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="clientEmail">Email Address (Optional)</label>
            <input
              type="email"
              id="clientEmail"
              name="email"
              placeholder="you@example.com"
              autoComplete="email"
              value={form.email}
              onChange={update('email')}
            />
          </div>

          <div className="form-group">
            <label htmlFor="projectType">What Service Do You Need?</label>
            <select
              id="projectType"
              name="service"
              value={form.service}
              onChange={update('service')}
            >
              <option value="">Select a service</option>
              {SERVICE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="projectMessage">Tell Us About Your Project</label>
            <textarea
              id="projectMessage"
              name="message"
              placeholder="Describe what you need..."
              value={form.message}
              onChange={update('message')}
            />
          </div>

          <button type="submit" className="btn btn-primary form-submit">
            Prepare My Inquiry <span className="btn-arrow">↗</span>
          </button>

          {error && (
            <p className="form-notice" style={{ color: '#f87171' }}>
              {error}
            </p>
          )}

          <p className="form-notice">
            This form will prepare a WhatsApp inquiry. It will not send anything until you review
            and confirm the message in WhatsApp.
          </p>
        </form>
      </div>
    </section>
  );
}
