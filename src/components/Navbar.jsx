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
            <div className="brand-monogram">
              <span>PC</span>
              <span className="brand-online-dot"></span>
            </div>
            <div className="brand-text">
              <span className="brand-name">{portfolioData.personal.name}</span>
              <span className="brand-tag">BACKEND DEVELOPER</span>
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
            {/* Social Icons (Desktop only - shown inside mobile drawer on small screens) */}
            <a
              href={portfolioData.personal.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn linkedin desktop-only"
              aria-label="LinkedIn Profile"
              title="Connect on LinkedIn"
            >
              <LinkedinIcon size={18} />
            </a>

            <a
              href={portfolioData.personal.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn instagram desktop-only"
              aria-label="Instagram Profile"
              title="Follow on Instagram"
            >
              <InstagramIcon size={18} />
            </a>

            <a
              href={portfolioData.personal.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn whatsapp desktop-only"
              aria-label="WhatsApp Direct Chat"
              title="Chat on WhatsApp (+91 9712165616)"
              style={{ color: '#25D366' }}
            >
              <WhatsAppIcon size={18} />
            </a>

            {/* Resume Button (Desktop) */}
            <button
              onClick={onOpenResume}
              className="btn btn-primary btn-sm nav-resume-btn desktop-only"
              title="View Resume"
            >
              <FileText size={15} />
              <span>Resume</span>
            </button>

            {/* Command Palette Trigger (Desktop) */}
            <button
              onClick={() => onOpenPalette(true)}
              className="theme-toggle-btn desktop-only"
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
        <div className="mobile-drawer-links">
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
        </div>

        <div className="mobile-drawer-actions">
          {/* Quick Search Trigger */}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenPalette(true);
            }}
            className="btn btn-secondary btn-sm"
            style={{ width: '100%', justifyContent: 'center' }}
          >
            <Search size={15} color="var(--accent-cyan)" />
            <span>Search & Commands (⌘K)</span>
          </button>

          {/* View Resume Button */}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenResume();
            }}
            className="btn btn-primary btn-sm"
            style={{ width: '100%', justifyContent: 'center' }}
          >
            <FileText size={16} />
            <span>View Resume</span>
          </button>

          {/* Social Row in Mobile Drawer */}
          <div className="mobile-drawer-socials">
            <a
              href={portfolioData.personal.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mobile-social-chip whatsapp"
              title="Chat on WhatsApp"
            >
              <WhatsAppIcon size={16} />
              <span>WhatsApp</span>
            </a>
            <a
              href={portfolioData.personal.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mobile-social-chip linkedin"
              title="LinkedIn Profile"
            >
              <LinkedinIcon size={16} />
              <span>LinkedIn</span>
            </a>
            <a
              href={portfolioData.personal.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mobile-social-chip instagram"
              title="Instagram"
            >
              <InstagramIcon size={16} />
              <span>Instagram</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
