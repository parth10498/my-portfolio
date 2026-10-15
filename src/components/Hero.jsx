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
  Cpu,
  Zap,
  Activity,
  Code2
} from 'lucide-react';
import { LinkedinIcon, InstagramIcon, TelegramIcon, WhatsAppIcon } from './SocialIcons';

export default function Hero({ portfolioData, onShowToast, onOpenPalette }) {
  const [copied, setCopied] = useState(false);
  const [stackMode, setStackMode] = useState('laravel'); // 'laravel' | 'ai'
  const [activeRoleIndex, setActiveRoleIndex] = useState(0);

  const laravelRoles = [
    "Laravel Backend Developer",
    "REST API & Database Architect",
    "MySQL & Database Query Optimizer"
  ];

  const aiRoles = [
    "Works With Any Tech Stack (AI-Powered)",
    "Cross-Language Rapid Prototyper",
    "Python, FastAPI, Node & Multi-Stack Backend",
    "Claude & Google Antigravity Power User"
  ];

  const activeRoles = stackMode === 'laravel' ? laravelRoles : aiRoles;

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveRoleIndex((prev) => (prev + 1) % activeRoles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [activeRoles.length]);

  const copySampleJson = () => {
    const payload = stackMode === 'laravel' ? {
      mode: "Core Laravel Engine",
      framework: "Laravel 11+ / PHP 8.3",
      coreFocus: ["REST APIs", "Razorpay / Stripe / Pine Labs", "IAP Recurring", "MySQL Indexing"],
      database_tuning: "Sub-50ms queries & normalized schemas",
      status: "Available for production backend roles"
    } : {
      mode: "AI-Assisted Tech-Agnostic",
      ai_accelerators: ["Claude", "Google Antigravity"],
      stack_coverage: ["Laravel/PHP", "Python/FastAPI", "Node.js", "Flutter Backend", "Go"],
      delivery_speed: "Accelerated feature prototyping & zero framework friction",
      adaptability: "Able to learn, architect, and ship in ANY technology"
    };

    navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
    setCopied(true);
    onShowToast("Terminal JSON payload copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero-section">
      <div className="section-wrapper">
        {/* Stitch Telemetry: HUD System Telemetry Bar */}
        <div className="hero-telemetry-bar">
          <div className="telemetry-item-status">
            <span className="telemetry-dot-status animate-pulse"></span>
            <span>BACKEND SYSTEM: <strong>OPERATIONAL</strong></span>
          </div>
          <div className="telemetry-metrics-group">
            <span className="telemetry-metric">LATENCY: <strong className="val-cyan">12ms</strong></span>
            <span className="metric-dot">•</span>
            <span className="telemetry-metric">QUERY: <strong className="val-emerald">INDEXED</strong></span>
            <span className="metric-dot">•</span>
            <span className="telemetry-metric">UPTIME: <strong className="val-laravel">99.98%</strong></span>
          </div>
        </div>

        <div className="hero-grid">
          {/* Left Column */}
          <div className="hero-text-col">
            {/* Mobility & Notice Tags + Interactive Mode Switcher Row */}
            <div className="hero-meta-row">
              <div className="hero-tags-group">
                <div className="hero-status-pill">
                  <span className="status-dot-wrapper">
                    <span className="status-dot-ping animate-ping"></span>
                    <span className="status-dot-solid"></span>
                  </span>
                  <span className="status-pill-text">Open for Backend Roles • Gujarat / India / Remote</span>
                </div>

                <span className="hero-tag-pill notice">
                  <span className="status-dot-notice"></span>
                  <span>Notice: 15–30 Days</span>
                </span>

                <span className="hero-tag-pill exp">
                  <span>3+ Years Professional Exp</span>
                </span>
              </div>

              {/* Unique Interactive Mode Switcher */}
              <div className="hero-mode-switcher">
                <button
                  type="button"
                  onClick={() => {
                    setStackMode('laravel');
                    onShowToast("Switched to Core Laravel Mode");
                  }}
                  className={`mode-btn ${stackMode === 'laravel' ? 'active-laravel' : ''}`}
                >
                  Laravel Core
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setStackMode('ai');
                    onShowToast("Switched to AI Any-Stack Mode");
                  }}
                  className={`mode-btn ${stackMode === 'ai' ? 'active-ai' : ''}`}
                >
                  <Sparkles size={11} />
                  <span>AI Any-Stack</span>
                </button>
              </div>
            </div>

            {/* Main Title */}
            <h1 className="hero-title">
              Hi, I'm <span className="gradient-text-brand">{portfolioData.personal.name}</span>
            </h1>

            {/* Dynamic Animated Role */}
            <div className="hero-role-rotator">
              <span key={`${stackMode}-${activeRoleIndex}`} className="animate-pulse">
                {activeRoles[activeRoleIndex]}
              </span>
            </div>

            {/* Subtitle */}
            <p className="hero-bio">
              {stackMode === 'laravel' ? (
                <>
                  Experienced in building mission-critical <strong>REST APIs, SaaS platforms, and admin dashboards</strong> using Laravel, PHP, and MySQL. Deep focus on <strong>database query optimization</strong> and payment integrations including <strong>Razorpay, Stripe, Pine Labs, and IAP recurring payments</strong>.
                </>
              ) : (
                <>
                  Core backend foundation in Laravel &amp; PHP, paired with <strong>advanced AI-assisted workflows (Claude, Google Antigravity)</strong> that empower me to <strong>rapidly build, prototype, and ship in ANY tech stack or language</strong> (Python, FastAPI, Node.js, Flutter backends, Go).
                </>
              )}
            </p>

            {/* Action Buttons */}
            <div className="hero-actions">
              <button
                onClick={() => scrollTo('projects')}
                className="btn btn-primary"
                id="hero-btn-projects"
              >
                <span>View Featured Projects</span>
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
                <span>LinkedIn</span>
              </a>

              <div className="hero-social-row">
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

                <a
                  href={portfolioData.personal.social.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-btn telegram"
                  title="Message on Telegram (@chaudhari_parth104)"
                  id="hero-btn-telegram"
                  style={{
                    background: 'rgba(34, 158, 217, 0.1)',
                    border: '1px solid rgba(34, 158, 217, 0.3)',
                    color: '#229ED9',
                    borderRadius: 'var(--radius-md)',
                    padding: '10px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all var(--transition-fast)'
                  }}
                >
                  <TelegramIcon size={20} />
                </a>

                <a
                  href={portfolioData.personal.social.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-btn whatsapp"
                  title="Direct WhatsApp Chat (+91 97121 65616)"
                  id="hero-btn-whatsapp"
                  style={{
                    background: 'rgba(37, 211, 102, 0.12)',
                    border: '1px solid rgba(37, 211, 102, 0.35)',
                    color: '#25D366',
                    borderRadius: 'var(--radius-md)',
                    padding: '10px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all var(--transition-fast)'
                  }}
                >
                  <WhatsAppIcon size={20} />
                </a>
              </div>
            </div>

            {/* Quick Stats Strip */}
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

          {/* Right Column: Visual Avatar + Morphing Terminal */}
          <div className="hero-visual-col">
            {/* Avatar with Status HUD */}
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
                    <span className="hero-avatar-badge-sub">
                      {stackMode === 'laravel' ? 'Laravel Developer' : 'AI Multi-Stack Engineer'}
                    </span>
                  </div>
                  <span className={`badge ${stackMode === 'laravel' ? 'badge-laravel' : 'badge-cyan'}`}>
                    <CheckCircle2 size={13} />
                    {stackMode === 'laravel' ? '3+ Yrs Exp' : 'AI Powered'}
                  </span>
                </div>
              </div>
            </div>

            {/* Interactive Morphing Terminal */}
            <div className="hero-terminal-card">
              <div className="terminal-header">
                <div className="terminal-controls">
                  <span className="terminal-dot red"></span>
                  <span className="terminal-dot yellow"></span>
                  <span className="terminal-dot green"></span>
                </div>
                <div className="terminal-title">
                  {stackMode === 'laravel' ? 'artisan::system_monitor' : 'ai-engine::stack-adaptor'}
                </div>
                <div className="terminal-badge">
                  <Sparkles size={12} />
                  <span>{stackMode === 'laravel' ? 'PHP 8.3 • Laravel 11' : 'AI Active • 12ms'}</span>
                </div>
              </div>

              <div className="terminal-body">
                <div className="terminal-cmd">
                  <span style={{ color: stackMode === 'laravel' ? 'var(--accent-laravel)' : 'var(--accent-cyan)' }}>$</span>
                  <span>
                    {stackMode === 'laravel'
                      ? 'php artisan dev:telemetry --verbose'
                      : 'ai-adapt --stack=any --prototype=active'}
                  </span>
                  <button
                    onClick={copySampleJson}
                    style={{ marginLeft: 'auto', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem' }}
                    title="Copy Payload"
                  >
                    {copied ? <Check size={14} color="#10B981" /> : <Copy size={14} />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="terminal-code">
                  {stackMode === 'laravel' ? (
                    <>
                      <span className="json-key">&#123;</span><br />
                      &nbsp;&nbsp;<span className="json-key">"mode"</span>: <span className="json-string">"Core Laravel Engine"</span>,<br />
                      &nbsp;&nbsp;<span className="json-key">"framework"</span>: <span className="json-string">"Laravel 11+ / PHP 8.x"</span>,<br />
                      &nbsp;&nbsp;<span className="json-key">"core_focus"</span>: [<span className="json-string">"REST APIs"</span>, <span className="json-string">"Razorpay/Stripe/PineLabs"</span>, <span className="json-string">"IAP Recurring"</span>],<br />
                      &nbsp;&nbsp;<span className="json-key">"database_tuning"</span>: <span className="json-string">"Sub-50ms queries & normalized schemas"</span>,<br />
                      &nbsp;&nbsp;<span className="json-key">"status"</span>: <span className="json-string">"Ready for Production"</span><br />
                      <span className="json-key">&#125;</span>
                    </>
                  ) : (
                    <>
                      <span className="json-key">&#123;</span><br />
                      &nbsp;&nbsp;<span className="json-key">"mode"</span>: <span className="json-string">"AI-Assisted Tech-Agnostic"</span>,<br />
                      &nbsp;&nbsp;<span className="json-key">"ai_tools"</span>: [<span className="json-string">"Claude"</span>, <span className="json-string">"Google Antigravity"</span>],<br />
                      &nbsp;&nbsp;<span className="json-key">"cross_stack"</span>: [<span className="json-string">"Laravel/PHP"</span>, <span className="json-string">"Python/FastAPI"</span>, <span className="json-string">"Flutter Backend"</span>, <span className="json-string">"Node.js"</span>],<br />
                      &nbsp;&nbsp;<span className="json-key">"velocity"</span>: <span className="json-string">"Rapid learning & instant prototyping"</span>,<br />
                      &nbsp;&nbsp;<span className="json-key">"adaptability"</span>: <span className="json-string">"Can work with ANY technology"</span><br />
                      <span className="json-key">&#125;</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
