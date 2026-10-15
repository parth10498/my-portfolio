import React, { useEffect } from 'react';
import { 
  X, 
  Printer, 
  Download, 
  Mail, 
  Phone, 
  MapPin, 
  Award, 
  GraduationCap, 
  Briefcase, 
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import { LinkedinIcon } from './SocialIcons';

export default function ResumeModal({ portfolioData, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-card" 
        style={{ maxWidth: '880px', padding: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div style={{ padding: '16px 24px', background: 'var(--bg-surface)', borderBottom: '1px solid var(--border-medium)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, color: 'var(--text-primary)' }}>
            <Briefcase size={18} color="var(--accent-laravel)" />
            <span>Curriculum Vitae • Parth Chaudhari</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button 
              onClick={handlePrint}
              className="btn btn-secondary btn-sm"
              title="Print or Save as PDF"
            >
              <Printer size={15} />
              <span>Print / Save PDF</span>
            </button>
            <button 
              onClick={onClose}
              className="btn btn-icon"
              style={{ color: 'var(--text-secondary)' }}
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Resume Content Paper */}
        <div style={{ padding: '40px', background: 'var(--bg-main)', color: 'var(--text-primary)', maxHeight: '78vh', overflowY: 'auto' }}>
          {/* Header */}
          <div style={{ borderBottom: '2px solid var(--border-medium)', paddingBottom: '20px', marginBottom: '24px' }}>
            <h2 style={{ fontSize: '2.2rem', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '4px' }}>
              {portfolioData.personal.name}
            </h2>
            <div style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--accent-laravel)', marginBottom: '12px' }}>
              {portfolioData.personal.role}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Mail size={14} color="var(--accent-cyan)" />
                {portfolioData.personal.email}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Phone size={14} color="var(--accent-cyan)" />
                {portfolioData.personal.phoneDisplay}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <MapPin size={14} color="var(--accent-cyan)" />
                {portfolioData.personal.location}
              </span>
              <a 
                href={portfolioData.personal.social.linkedin} 
                target="_blank" 
                rel="noreferrer" 
                style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#38BDF8' }}
              >
                <LinkedinIcon size={14} />
                LinkedIn Profile
              </a>
            </div>
          </div>

          {/* Summary */}
          <div style={{ marginBottom: '28px' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--accent-cyan)', marginBottom: '8px' }}>
              Professional Summary
            </h3>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              {portfolioData.personal.bio}
            </p>
          </div>

          {/* Work Experience */}
          <div style={{ marginBottom: '28px' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--accent-cyan)', marginBottom: '16px' }}>
              Professional Work Experience
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
              {portfolioData.workExperience.map((exp) => (
                <div key={exp.id}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', marginBottom: '4px' }}>
                    <div>
                      <strong style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>{exp.company}</strong>
                      <span style={{ color: 'var(--text-muted)' }}> — {exp.role}</span>
                    </div>
                    <div style={{ fontSize: '0.82rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                      {exp.period} | {exp.location}
                    </div>
                  </div>

                  <ul style={{ paddingLeft: '20px', marginTop: '8px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {exp.achievements.map((ach, i) => (
                      <li key={i} style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                        {ach}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Project Experience */}
          <div style={{ marginBottom: '28px' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--accent-cyan)', marginBottom: '14px' }}>
              Project Experience
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {portfolioData.projects.map((proj) => (
                <div key={proj.id} style={{ padding: '14px', background: 'rgba(255, 255, 255, 0.02)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.96rem', color: 'var(--text-primary)', marginBottom: '4px' }}>
                    {proj.title}
                  </div>
                  <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                    {proj.shortDescription}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--accent-laravel)', fontFamily: 'var(--font-mono)' }}>
                    Stack: {proj.tags.join(', ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills */}
          <div style={{ marginBottom: '28px' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--accent-cyan)', marginBottom: '12px' }}>
              Technical Skills
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px', fontSize: '0.86rem' }}>
              <div>
                <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: '2px' }}>Languages</strong>
                <span style={{ color: 'var(--text-secondary)' }}>PHP, JavaScript, Python, HTML, CSS</span>
              </div>
              <div>
                <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: '2px' }}>Frameworks & Libraries</strong>
                <span style={{ color: 'var(--text-secondary)' }}>Laravel, Livewire, Filament, FastAPI, Bootstrap</span>
              </div>
              <div>
                <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: '2px' }}>Databases</strong>
                <span style={{ color: 'var(--text-secondary)' }}>MySQL, Database Design, Query Optimization</span>
              </div>
              <div>
                <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: '2px' }}>AI-Assisted Development</strong>
                <span style={{ color: 'var(--text-secondary)' }}>Claude, Google Antigravity</span>
              </div>
              <div>
                <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: '2px' }}>Tools & UI/UX</strong>
                <span style={{ color: 'var(--text-secondary)' }}>Google Stitch (UI/UX), Git/GitHub, Postman, VS Code, SourceTree, Bruno</span>
              </div>
              <div>
                <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: '2px' }}>Backend Concepts</strong>
                <span style={{ color: 'var(--text-secondary)' }}>RESTful APIs, RBAC Auth, Payment Gateways (Razorpay, Stripe, Pine Labs, IAP Recurring), MVC</span>
              </div>
            </div>
          </div>

          {/* Education & Core Competencies */}
          <div style={{ display: 'grid', gridTemplateColumns: portfolioData.awards && portfolioData.awards.length > 0 ? '1fr 1fr' : '1fr', gap: '20px' }}>
            <div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--accent-cyan)', marginBottom: '10px' }}>
                Education
              </h3>
              {portfolioData.education.map((e, idx) => (
                <div key={idx} style={{ marginBottom: '10px', fontSize: '0.86rem' }}>
                  <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{e.degree}</div>
                  <div style={{ color: 'var(--text-secondary)' }}>{e.institution}</div>
                  <div style={{ color: 'var(--accent-emerald)', fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
                    {e.score} | {e.period}
                  </div>
                </div>
              ))}
            </div>

            {portfolioData.awards && portfolioData.awards.length > 0 && (
              <div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--accent-cyan)', marginBottom: '10px' }}>
                  Awards & Recognition
                </h3>
                {portfolioData.awards.map((a, idx) => (
                  <div key={idx} style={{ fontSize: '0.86rem' }}>
                    <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{a.title} ({a.year})</div>
                    <div style={{ color: '#F59E0B' }}>{a.organization}</div>
                    <div style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>{a.description}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
