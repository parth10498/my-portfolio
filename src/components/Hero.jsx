import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  Terminal, 
  CheckCircle2, 
  Copy, 
  Check, 
  Sparkles,
  Layers,
  Database,
  ShieldCheck,
  Cpu
} from 'lucide-react';
import { LinkedinIcon, InstagramIcon } from './SocialIcons';

export default function Hero({ portfolioData, onShowToast }) {
  const [copied, setCopied] = useState(false);
  const [activeRoleIndex, setActiveRoleIndex] = useState(0);

  const roles = [
    "Laravel Backend Developer",
    "Works With Any Tech Stack (AI-Powered)",
    "REST API & Microservices Architect",
    "MySQL & Database Query Optimizer"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [roles.length]);

  const copySampleJson = () => {
    const jsonStr = JSON.stringify(portfolioData.apiEndpoints[0].response, null, 2);
    navigator.clipboard.writeText(jsonStr);
    setCopied(true);
    onShowToast("Developer API profile JSON copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero-section">
      <div className="section-wrapper">
        <div className="hero-grid">
          {/* Hero Left Content */}
          <div className="hero-text-col">
            {/* Status Pill */}
            <div className="hero-status-pill">
              <span className="status-dot-wrapper">
                <span className="status-dot-ping animate-ping"></span>
                <span className="status-dot-solid"></span>
              </span>
              <span>Available for Backend & SaaS Roles • {portfolioData.personal.workingLocations}</span>
            </div>

            {/* Main Title */}
            <h1 className="hero-title">
              Hi, I'm <span className="gradient-text-brand">{portfolioData.personal.name}</span>
            </h1>

            {/* Animated Role */}
            <div className="hero-role-rotator">
              <span className="hero-role-prompt">&gt;</span>
              <span key={activeRoleIndex} className="animate-pulse">
                {roles[activeRoleIndex]}
              </span>
            </div>

            {/* Subtitle / Bio */}
            <p className="hero-bio">
              {portfolioData.personal.bio}
            </p>

            {/* CTAs */}
            <div className="hero-actions">
              <button 
                onClick={() => scrollTo('projects')} 
                className="btn btn-primary"
                id="hero-btn-projects"
              >
                <span>View My Projects</span>
                <ArrowRight size={18} />
              </button>

              <button 
                onClick={() => scrollTo('contact')} 
                className="btn btn-secondary"
                id="hero-btn-contact"
              >
                <span>Contact Me</span>
              </button>

              <a
                href={portfolioData.personal.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-linkedin"
                id="hero-btn-linkedin"
              >
                <LinkedinIcon size={18} />
                <span>Connect on LinkedIn</span>
              </a>

              <a
                href={portfolioData.personal.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn instagram"
                title="Follow on Instagram (@jony_chaudhari10)"
                id="hero-btn-instagram"
              >
                <InstagramIcon size={20} />
              </a>
            </div>

            {/* Stats Row */}
            <div className="hero-stats-row">
              {portfolioData.stats.map((st, i) => (
                <div key={i} className="hero-stat-card">
                  <div className="hero-stat-value">{st.value}</div>
                  <div className="hero-stat-label">{st.label}</div>
                  <div className="hero-stat-detail">{st.detail}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Right Visuals */}
          <div className="hero-visual-col">
            {/* Avatar Card */}
            <div className="hero-avatar-card">
              <div className="hero-avatar-wrapper">
                <img 
                  src={portfolioData.personal.avatar} 
                  alt="Parth Chaudhari - Laravel Developer" 
                  className="hero-avatar-img"
                />
                
                <div className="hero-avatar-badge">
                  <div className="hero-avatar-badge-text">
                    <span className="hero-avatar-badge-title">Parth Chaudhari</span>
                    <span className="hero-avatar-badge-sub">Laravel Backend Dev • 3+ Yrs Exp</span>
                  </div>
                  <span className="badge badge-laravel">
                    <CheckCircle2 size={13} />
                    Verified
                  </span>
                </div>
              </div>
            </div>

            {/* Interactive Live Terminal Snippet */}
            <div className="hero-terminal-card">
              <div className="terminal-header">
                <div className="terminal-controls">
                  <span className="terminal-dot red"></span>
                  <span className="terminal-dot yellow"></span>
                  <span className="terminal-dot green"></span>
                </div>
                <div className="terminal-title">laravel-artisan :: api-route-inspector</div>
                <div className="terminal-badge">
                  <Sparkles size={12} />
                  <span>200 OK • 16ms</span>
                </div>
              </div>

              <div className="terminal-body">
                <div className="terminal-cmd">
                  <span style={{ color: 'var(--accent-laravel)' }}>$</span>
                  <span>curl -X GET /api/v1/developer/parth</span>
                  <button 
                    onClick={copySampleJson}
                    style={{ marginLeft: 'auto', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem' }}
                    title="Copy API Output"
                  >
                    {copied ? <Check size={14} color="#10B981" /> : <Copy size={14} />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <div className="terminal-code">
                  <span className="json-key">&#123;</span><br />
                  &nbsp;&nbsp;<span className="json-key">"name"</span>: <span className="json-string">"Parth Chaudhari"</span>,<br />
                  &nbsp;&nbsp;<span className="json-key">"role"</span>: <span className="json-string">"Laravel Backend Developer"</span>,<br />
                  &nbsp;&nbsp;<span className="json-key">"experience"</span>: <span className="json-string">"3+ years"</span>,<br />
                  &nbsp;&nbsp;<span className="json-key">"core_skills"</span>: [<span className="json-string">"Laravel"</span>, <span className="json-string">"PHP"</span>, <span className="json-string">"MySQL"</span>, <span className="json-string">"REST APIs"</span>],<br />
                  &nbsp;&nbsp;<span className="json-key">"ai_acceleration"</span>: [<span className="json-string">"Claude"</span>, <span className="json-string">"Google Antigravity"</span>],<br />
                  &nbsp;&nbsp;<span className="json-key">"status"</span>: <span className="json-string">"Available for opportunities"</span><br />
                  <span className="json-key">&#125;</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
