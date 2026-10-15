import React from 'react';
import { 
  Mail, 
  ArrowUp,
  Heart,
  Code2
} from 'lucide-react';
import { LinkedinIcon, InstagramIcon, TelegramIcon, WhatsAppIcon } from './SocialIcons';

export default function Footer({ portfolioData, onScrollTop, visitorCount }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div className="brand-monogram">PC</div>
            <div>
              <div style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--text-primary)' }}>
                {portfolioData.personal.name}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                {portfolioData.personal.role} • 3+ Years Experience
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <a
              href={portfolioData.personal.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn linkedin"
              aria-label="LinkedIn"
              title="Connect on LinkedIn"
            >
              <LinkedinIcon size={18} />
            </a>

            <a
              href={portfolioData.personal.social.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn telegram"
              aria-label="Telegram"
              title="Message on Telegram (@chaudhari_parth104)"
            >
              <TelegramIcon size={18} />
            </a>

            <a
              href={portfolioData.personal.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn instagram"
              aria-label="Instagram"
              title="Follow on Instagram"
            >
              <InstagramIcon size={18} />
            </a>

            <a
              href={portfolioData.personal.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn whatsapp"
              aria-label="WhatsApp"
              title="Chat on WhatsApp (+91 9712165616)"
              style={{ color: '#25D366' }}
            >
              <WhatsAppIcon size={18} />
            </a>

            <a
              href={`mailto:${portfolioData.personal.email}`}
              className="social-icon-btn"
              aria-label="Email"
              title="Send Direct Email"
            >
              <Mail size={18} />
            </a>

            <button
              onClick={onScrollTop}
              className="social-icon-btn"
              aria-label="Scroll to top"
              title="Back to Top"
            >
              <ArrowUp size={18} />
            </button>
          </div>
        </div>

        <div className="footer-bottom">
          <div>
            &copy; {currentYear} {portfolioData.personal.name}. All rights reserved.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
            {visitorCount && (
              <div className="visitor-badge" title="Total unique portfolio visits tracked">
                <span className="visitor-pulse-dot" />
                <span>{Number(visitorCount).toLocaleString()} Visits</span>
              </div>
            )}
            <span>Engineered with React.js &amp; Senior Backend Precision</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
