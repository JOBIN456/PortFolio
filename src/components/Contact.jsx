import React, { useState } from 'react';
import { Check, Copy, ExternalLink, Send } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const EMPTY_FORM = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const { personal } = portfolioData;
  const [form, setForm] = useState(EMPTY_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const name = form.name.trim();
  const subject = encodeURIComponent(form.subject.trim() || `Inquiry from ${name || 'Portfolio Visitor'}`);
  const body = encodeURIComponent(
    `Hi Jobin,\n\n${form.message.trim()}\n\n---\nFrom: ${name || 'Visitor'}\nEmail: ${form.email.trim() || 'Not provided'}`
  );
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${personal.email}&su=${subject}&body=${body}`;

  // Both buttons submit the form, so the required message is checked either way.
  const handleSubmit = (e) => {
    e.preventDefault();
    if (e.nativeEvent.submitter?.value === 'gmail') {
      window.open(gmailUrl, '_blank', 'noopener,noreferrer');
    } else {
      window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
    }
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setForm(EMPTY_FORM);
  };

  return (
    <section className="section contact" id="contact">
      <div className="contact-info">
        <h2>Get in touch</h2>
        <p>
          I'm available for full-time full stack AI roles and consulting on generative AI, agents and computer vision.
        </p>
        <dl>
          <div>
            <dt>Email</dt>
            <dd>
              <a href={`mailto:${personal.email}`}>{personal.email}</a>
              <button type="button" className="copy" onClick={copyEmail}>
                {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? 'Copied' : 'Copy'}
              </button>
            </dd>
          </div>
          <div>
            <dt>Phone</dt>
            <dd><a href={`tel:${personal.phone.replace(/\s+/g, '')}`}>{personal.phone}</a></dd>
          </div>
          <div>
            <dt>Location</dt>
            <dd>{personal.location}</dd>
          </div>
        </dl>
      </div>

      {submitted ? (
        <div className="contact-form sent" role="status">
          <h3>Your message is ready to send</h3>
          <p>
            It should be open in your mail app or Gmail, addressed to {personal.email}. Press Send there to deliver it.
          </p>
          <div className="actions">
            <a href={gmailUrl} target="_blank" rel="noopener noreferrer" className="btn">
              <ExternalLink size={16} aria-hidden="true" /> Open in Gmail
            </a>
            <button type="button" className="btn" onClick={handleReset}>Write another</button>
          </div>
        </div>
      ) : (
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="contact-name">Your name</label>
            <input id="contact-name" type="text" autoComplete="name" value={form.name} onChange={update('name')} />
          </div>
          <div className="field">
            <label htmlFor="contact-email">Your email</label>
            <input id="contact-email" type="email" autoComplete="email" value={form.email} onChange={update('email')} />
          </div>
          <div className="field wide">
            <label htmlFor="contact-subject">Subject</label>
            <input id="contact-subject" type="text" value={form.subject} onChange={update('subject')} />
          </div>
          <div className="field wide">
            <label htmlFor="contact-message">Message (required)</label>
            <textarea id="contact-message" rows={5} required value={form.message} onChange={update('message')} />
          </div>
          <div className="actions wide">
            <button type="submit" className="btn btn-primary">
              <Send size={16} aria-hidden="true" /> Send via mail app
            </button>
            <button type="submit" value="gmail" className="btn">
              <ExternalLink size={16} aria-hidden="true" /> Send via Gmail
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
