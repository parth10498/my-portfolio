import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  Moon, 
  Sun, 
  FileText,
  Terminal,
  ExternalLink,
  Search
} from 'lucide-react';
import { LinkedinIcon, InstagramIcon, TelegramIcon, WhatsAppIcon } from './SocialIcons';

export default function Navbar({ theme, toggleTheme, onOpenResume, onOpenPalette, portfolioData }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      const sections = ['home', 'about', 'skills', 'experience', 'projects', 'location', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Mobility', href: '#location' },
    { label: 'Contact', href: '#contact' }
  ];

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        <div className="navbar-inner">
          <a href="#home" className="brand-logo" onClick={(e) => handleLinkClick(e, '#home')}>
            <div className="brand-monogram">PC</div>
            <div className="brand-text">
              <span className="brand-name">{portfolioData.personal.name}</span>
              <span className="brand-tag">backend.dev</span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <ul className="nav-links">
            {navLinks.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className={`nav-link ${activeSection === item.href.slice(1) ? 'active' : ''}`}
                  onClick={(e) => handleLinkClick(e, item.href)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Nav Actions */}
          <div className="nav-actions">
            {/* Social Icons */}
            <a
              href={portfolioData.personal.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn linkedin"
              aria-label="LinkedIn Profile"
              title="Connect on LinkedIn"
            >
              <LinkedinIcon size={18} />
            </a>

            <a
              href={portfolioData.personal.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn instagram"
              aria-label="Instagram Profile"
              title="Follow on Instagram"
            >
              <InstagramIcon size={18} />
            </a>

            <a
              href={portfolioData.personal.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn whatsapp"
              aria-label="WhatsApp Direct Chat"
              title="Chat on WhatsApp (+91 9712165616)"
              style={{ color: '#25D366' }}
            >
              <WhatsAppIcon size={18} />
            </a>

            {/* Resume Button */}
            <button
              onClick={onOpenResume}
              className="btn btn-primary btn-sm nav-resume-btn"
              title="View Resume"
            >
              <FileText size={15} />
              <span>Resume</span>
            </button>

            {/* Command Palette Trigger */}
            <button
              onClick={() => onOpenPalette(true)}
              className="theme-toggle-btn"
              style={{ width: 'auto', padding: '0 10px', gap: '6px', fontSize: '0.78rem', fontFamily: 'var(--font-mono)' }}
              title="Quick Search & Commands (Ctrl + K)"
            >
              <Search size={15} color="var(--accent-cyan)" />
              <kbd style={{ fontSize: '0.68rem', padding: '1px 5px', background: 'rgba(255,255,255,0.08)', borderRadius: '3px' }}>⌘K</kbd>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="theme-toggle-btn"
              aria-label="Toggle color theme"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="mobile-menu-btn"
              aria-label="Toggle mobile navigation menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        {navLinks.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className={`mobile-nav-link ${activeSection === item.href.slice(1) ? 'active' : ''}`}
            onClick={(e) => handleLinkClick(e, item.href)}
          >
            {item.label}
          </a>
        ))}
        <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenResume();
            }}
            className="btn btn-primary btn-sm"
            style={{ width: '100%' }}
          >
            <FileText size={16} />
            <span>View Resume</span>
          </button>
        </div>
      </div>
    </>
  );
}
