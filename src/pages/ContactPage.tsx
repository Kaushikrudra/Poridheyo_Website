import React, { useState } from 'react';
import { CornerFloral } from '../components/HeritageOrnaments';
import './ContactPage.css';

interface FormState {
  name: string;
  contact: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  contact: '',
  subject: 'Custom Sizing / Wedding Query',
  message: '',
};

export const ContactPage: React.FC = () => {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    setForm(INITIAL_FORM);
  };

  return (
    <div className="container section">
      <div className="section-header">
        <p className="section-eyebrow">পরিদেয় &bull; যোগাযোগ</p>
        <h1 className="section-title">Contact Us</h1>
        <p className="section-subtitle">
          Have a question about wedding orders, fabric care, or bespoke Kolkata fits? Write to us.
        </p>
        <div className="gold-ornamental-line" />
      </div>

      <div className="contact-grid">
        <div className="contact-info heritage-surface">
          <CornerFloral position="top-right" />
          <h2>Kolkata Atelier</h2>
          <p className="contact-info__intro">
            Visit our Kolkata store or reach out directly via phone, email, or WhatsApp for
            festive styling and custom sizing assistance.
          </p>

          <dl className="contact-details">
            <div>
              <dt>Address</dt>
              <dd>20/A/1 SITALA MATA LANE, Kolkata &ndash; 700090, West Bengal, India</dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>
                <a href="tel:+918697807405">+91 86978 07405</a> /{' '}
                <a href="tel:08697807405">086978 07405</a>
              </dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href="mailto:keyamunshi3@gmail.com">keyamunshi3@gmail.com</a>
              </dd>
            </div>
            <div>
              <dt>Store Hours</dt>
              <dd>Tuesday &ndash; Sunday: 11:00 AM to 8:30 PM</dd>
            </div>
          </dl>

          <a
            href="https://wa.me/918697807405?text=Namaskar%20Poridheyo%2C%20I%20have%20an%20enquiry."
            target="_blank"
            rel="noreferrer"
            className="btn btn-gold"
          >
            Chat on WhatsApp
          </a>
        </div>

        <div className="contact-form-card heritage-surface">
          <h2>Send a Message</h2>

          {submitted && (
            <div className="contact-success" role="status">
              <strong>Dhanyabad / ধন্যবাদ!</strong> Your demo message has been received. Our
              Kolkata styling team will reach out shortly (demo mode &mdash; no backend connected).
            </div>
          )}

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="contact-name">Your Name</label>
              <input
                id="contact-name"
                type="text"
                required
                placeholder="e.g. Anirban Chatterjee"
                value={form.name}
                onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-info">Phone or Email</label>
              <input
                id="contact-info"
                type="text"
                required
                placeholder="e.g. +91 86978 07405 or anirban@example.com"
                value={form.contact}
                onChange={(e) => setForm((prev) => ({ ...prev, contact: e.target.value }))}
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-subject">Topic</label>
              <select
                id="contact-subject"
                value={form.subject}
                onChange={(e) => setForm((prev) => ({ ...prev, subject: e.target.value }))}
              >
                <option value="Custom Sizing / Wedding Query">
                  Custom Sizing / Wedding Query
                </option>
                <option value="Kurta Pyjama Order">Kurta Pyjama Order</option>
                <option value="Shirts & Corporate Gifting">Shirts &amp; Bulk Enquiry</option>
                <option value="General Feedback">General Feedback</option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                rows={4}
                required
                placeholder="Share your preferred size, occasion, or question..."
                value={form.message}
                onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
              />
            </div>

            <button type="submit" className="btn btn-primary">
              Send Enquiry
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
