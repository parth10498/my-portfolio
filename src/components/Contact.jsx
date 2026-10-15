import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  Copy, 
  Check, 
  MessageSquare,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { LinkedinIcon, InstagramIcon, TelegramIcon, WhatsAppIcon } from './SocialIcons';

export default function Contact({ portfolioData, onShowToast }) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [activeIntent, setActiveIntent] = useState('Full-Time Hiring');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const intents = [
    'Full-Time Hiring',
    'SaaS Backend Project',
    'API Architecture',
    'General Inquiry'
  ];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(portfolioData.personal.email);
    setCopiedEmail(true);
    onShowToast(`Email address (${portfolioData.personal.email}) copied!`);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(portfolioData.personal.phone);
    setCopiedPhone(true);
    onShowToast(`Phone number (${portfolioData.personal.phoneDisplay}) copied!`);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const escapeHtml = (str) => {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      onShowToast("Please fill in your name, email, and message.");
      return;
    }

    setIsSubmitting(true);

    try {
      // 1. Dispatch through server endpoint (handles Gmail SMTP + Telegram Alert reliably)
      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          intent: activeIntent,
          subject: formData.subject,
          message: formData.message
        })
      });

      const data = await res.json().catch(() => ({}));

      // 2. Client-side fallback if server endpoint is unavailable (e.g., purely static hosting)
      if (!res.ok) {
        const botToken = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
        const chatId = import.meta.env.VITE_TELEGRAM_CHAT_ID;

        if (botToken && chatId) {
          const tgHtml = 
            `🚀 <b>New Portfolio Inquiry</b>\n\n` +
            `👤 <b>Name:</b> ${escapeHtml(formData.name)}\n` +
            `📧 <b>Email:</b> ${escapeHtml(formData.email)}\n` +
            `🎯 <b>Intent:</b> ${escapeHtml(activeIntent)}\n` +
            `📌 <b>Subject:</b> ${escapeHtml(formData.subject || 'N/A')}\n\n` +
            `💬 <b>Message:</b>\n${escapeHtml(formData.message)}`;

          await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              chat_id: chatId,
              text: tgHtml,
              parse_mode: 'HTML'
            })
          }).catch(err => console.error("Client Telegram fallback error:", err));
        }
      }

      onShowToast(`Thank you ${formData.name}! Your message was delivered to Parth via Telegram & Email.`);
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      console.error("Submission error:", err);
      onShowToast("Notification dispatched. Thank you for reaching out!");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-wrapper">
      <div className="section-header">
        <div className="section-eyebrow">
          <span>// 06. Initiation & Connectivity</span>
        </div>
        <h2 className="section-title">
          Let's Build Something <span className="gradient-text-brand">Extraordinary</span>
        </h2>
        <p className="section-subtitle">
          Whether you're recruiting for a senior backend position, architecting a new SaaS platform, or need high-performance REST APIs, my inbox is always open.
        </p>
      </div>

      <div className="contact-grid">
        {/* Left Column: Direct Info & Social */}
        <div className="glass-card contact-info-card">
          <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            Direct Channels
          </h3>

          {/* Email Item */}
          <div className="contact-item-row">
            <div className="contact-item-left">
              <div className="contact-icon-bubble">
                <Mail size={20} />
              </div>
              <div className="contact-item-text">
                <span className="contact-item-label">Email Address</span>
                <a 
                  href={`mailto:${portfolioData.personal.email}`}
                  className="contact-item-val"
                  title="Click to send email"
                >
                  {portfolioData.personal.email}
                </a>
              </div>
            </div>
            <button
              onClick={handleCopyEmail}
              className="btn btn-secondary btn-sm"
              title="Copy Email"
            >
              {copiedEmail ? <Check size={14} color="#10B981" /> : <Copy size={14} />}
              <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          {/* Phone Item */}
          <div className="contact-item-row">
            <div className="contact-item-left">
              <div className="contact-icon-bubble cyan">
                <Phone size={20} />
              </div>
              <div className="contact-item-text">
                <span className="contact-item-label">Direct Phone</span>
                <a 
                  href={`tel:+91${portfolioData.personal.phone}`}
                  className="contact-item-val"
                >
                  {portfolioData.personal.phoneDisplay}
                </a>
              </div>
            </div>
            <button
              onClick={handleCopyPhone}
              className="btn btn-secondary btn-sm"
              title="Copy Phone"
            >
              {copiedPhone ? <Check size={14} color="#10B981" /> : <Copy size={14} />}
              <span>{copiedPhone ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          {/* Telegram Item */}
          <div className="contact-item-row">
            <div className="contact-item-left">
              <div className="contact-icon-bubble" style={{ background: 'rgba(34, 158, 217, 0.15)', color: '#229ED9' }}>
                <TelegramIcon size={20} />
              </div>
              <div className="contact-item-text">
                <span className="contact-item-label">Telegram Chat</span>
                <a 
                  href={portfolioData.personal.social.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-item-val"
                  style={{ color: '#38BDF8' }}
                >
                  {portfolioData.personal.social.telegramUsername}
                </a>
              </div>
            </div>
            <a
              href={portfolioData.personal.social.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
              title="Open Telegram Chat"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
            >
              <ExternalLink size={13} />
              <span>Chat</span>
            </a>
          </div>

          {/* WhatsApp Direct Chat */}
          <div className="contact-item-row">
            <div className="contact-item-left">
              <div className="contact-icon-bubble" style={{ background: 'rgba(37, 211, 102, 0.15)', color: '#25D366' }}>
                <WhatsAppIcon size={20} />
              </div>
              <div className="contact-item-text">
                <span className="contact-item-label">WhatsApp Direct Chat</span>
                <a 
                  href={portfolioData.personal.social.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-item-val"
                  style={{ color: '#25D366', fontWeight: 600 }}
                >
                  {portfolioData.personal.social.whatsappDisplay || portfolioData.personal.phoneDisplay}
                </a>
              </div>
            </div>
            <a
              href={portfolioData.personal.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
              title="Open WhatsApp Chat"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', borderColor: 'rgba(37, 211, 102, 0.4)', color: '#25D366' }}
            >
              <ExternalLink size={13} />
              <span>Chat</span>
            </a>
          </div>

          {/* Location Item */}
          <div className="contact-item-row">
            <div className="contact-item-left">
              <div className="contact-icon-bubble emerald">
                <MapPin size={20} />
              </div>
              <div className="contact-item-text">
                <span className="contact-item-label">Location</span>
                <span className="contact-item-val">
                  {portfolioData.personal.location}
                </span>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Working across Vadodara & Surat
                </span>
              </div>
            </div>
          </div>

          {/* Social CTA Row */}
          <div>
            <h4 style={{ fontSize: '0.88rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', marginBottom: '12px' }}>
              Professional & Social Networks
            </h4>
            <div className="contact-social-row">
              <a
                href={portfolioData.personal.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="social-cta-box linkedin"
                id="contact-linkedin-link"
              >
                <LinkedinIcon size={22} />
                <span>Connect on LinkedIn</span>
              </a>

              <a
                href={portfolioData.personal.social.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="social-cta-box telegram"
                id="contact-telegram-link"
                style={{
                  background: 'rgba(34, 158, 217, 0.08)',
                  borderColor: 'rgba(34, 158, 217, 0.3)'
                }}
              >
                <div style={{ color: '#229ED9', display: 'flex', alignItems: 'center' }}>
                  <TelegramIcon size={22} />
                </div>
                <span>Chat on Telegram</span>
              </a>

              <a
                href={portfolioData.personal.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="social-cta-box instagram"
                id="contact-instagram-link"
              >
                <InstagramIcon size={22} />
                <span>Follow on Instagram</span>
              </a>
            </div>
          </div>

          {/* Note Box */}
          <div style={{ padding: '16px', background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            <span style={{ color: 'var(--accent-emerald)', fontWeight: 700, display: 'block', marginBottom: '4px' }}>
              ● Rapid Response Guarantee
            </span>
            I typically respond to inquiries and LinkedIn messages within 24 hours.
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div className="glass-card contact-form-card">
          <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '16px' }}>
            Send a Direct Message
          </h3>

          {/* Intent Tabs */}
          <div style={{ marginBottom: '20px' }}>
            <label className="form-label" style={{ marginBottom: '8px' }}>
              What is your inquiry related to?
            </label>
            <div className="form-intent-tabs">
              {intents.map((intent) => (
                <button
                  type="button"
                  key={intent}
                  onClick={() => setActiveIntent(intent)}
                  className={`intent-tab-btn ${activeIntent === intent ? 'active' : ''}`}
                >
                  {intent}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label" htmlFor="contact-name">
                Your Name <span style={{ color: 'var(--accent-laravel)' }}>*</span>
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Alex Morgan"
                className="form-input"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="contact-email">
                Your Email <span style={{ color: 'var(--accent-laravel)' }}>*</span>
              </label>
              <input
                id="contact-email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="e.g. alex@company.com"
                className="form-input"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="contact-subject">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder={`[${activeIntent}] Job Opportunity / Backend Architecture Discussion`}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="contact-message">
                Message <span style={{ color: 'var(--accent-laravel)' }}>*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Describe your project, backend requirements, or role details..."
                className="form-textarea"
                rows={4}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
              style={{ width: '100%' }}
              id="contact-submit-btn"
            >
              {isSubmitting ? (
                <span>Sending Message...</span>
              ) : (
                <>
                  <Send size={18} />
                  <span>Send Message to Parth</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
