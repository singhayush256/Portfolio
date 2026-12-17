import { FormEvent, useState } from 'react';
import { profile } from '../data/portfolio';

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [statusType, setStatusType] = useState<'info' | 'error'>('info');
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (subject.trim().length < 3) {
      nextErrors.subject = 'Please add a short subject (at least 3 characters).';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Please write a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatusMessage(null);

    if (honeypot.trim() !== '') {
      return;
    }

    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatusType('error');
      setStatusMessage('Please fix the highlighted fields before continuing.');
      return;
    }

    setSubmitting(true);
    try {
      const encodedSubject = encodeURIComponent(subject.trim());
      const encodedBody = encodeURIComponent(
        `From: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
      );
      window.location.href = `mailto:${profile.email}?subject=${encodedSubject}&body=${encodedBody}`;
      setStatusType('info');
      setStatusMessage(
        `Prepared your message for ${profile.email} in your default email app. If no email app opened, please copy the email address on the left to send directly.`,
      );
    } catch {
      setStatusType('error');
      setStatusMessage(
        `Could not launch an email client automatically. Please email ${profile.email} directly.`,
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setStatusType('info');
      setStatusMessage(`Email address: ${profile.email}`);
    }
  };

  return (
    <section id="contact" className="section contact-section" aria-labelledby="contact-heading">
      <div className="section-head">
        <p className="eyebrow">09 / GET IN TOUCH</p>
        <h2 id="contact-heading">
          Have an idea?
          <br />
          <i>Let's talk.</i>
        </h2>
      </div>

      <div className="contact-grid">
        <div className="contact-links">
          <div className="email-copy-row">
            <a href={`mailto:${profile.email}`}>{profile.email} ↗</a>
            <button
              type="button"
              className="copy-email-btn"
              onClick={handleCopyEmail}
            >
              {copied ? 'Copied!' : 'Copy email'}
            </button>
          </div>
          <a href={profile.phoneHref}>{profile.phoneDisplay}</a>
          <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer">
            WhatsApp Me ↗
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn ↗
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
          <a href={profile.instagram} target="_blank" rel="noopener noreferrer">
            Instagram ↗
          </a>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="hp-field" aria-hidden="true">
            <label htmlFor="contact-website">
              Website
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </label>
          </div>

          <label htmlFor="contact-name">
            Your name
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'error-name' : undefined}
            />
            {errors.name && (
              <span id="error-name" className="field-error" role="alert">
                {errors.name}
              </span>
            )}
          </label>

          <label htmlFor="contact-email">
            Email address
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'error-email' : undefined}
            />
            {errors.email && (
              <span id="error-email" className="field-error" role="alert">
                {errors.email}
              </span>
            )}
          </label>

          <label htmlFor="contact-subject">
            Subject
            <input
              id="contact-subject"
              name="subject"
              type="text"
              required
              placeholder="Internship opportunity or project inquiry"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? 'error-subject' : undefined}
            />
            {errors.subject && (
              <span id="error-subject" className="field-error" role="alert">
                {errors.subject}
              </span>
            )}
          </label>

          <label htmlFor="contact-message">
            Message
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              required
              placeholder="Write your message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'error-message' : undefined}
            />
            {errors.message && (
              <span id="error-message" className="field-error" role="alert">
                {errors.message}
              </span>
            )}
          </label>

          <button className="pill light" type="submit" disabled={submitting}>
            {submitting ? 'Preparing email…' : 'Open in Email App ↗'}
          </button>

          {statusMessage && (
            <small
              role="status"
              className={statusType === 'error' ? 'form-status-error' : 'form-status-info'}
            >
              {statusMessage}
            </small>
          )}
        </form>
      </div>
    </section>
  );
}
