import React from 'react';
import { 
  Server, 
  Database, 
  ShieldCheck, 
  Zap, 
  Award, 
  GraduationCap, 
  CheckCircle,
  Clock,
  Users,
  Compass,
  FileCheck
} from 'lucide-react';

export default function About({ portfolioData }) {
  const pillars = [
    {
      icon: <Server size={20} />,
      title: "REST APIs & Architecture",
      desc: "Robust, decoupled RESTful APIs following enterprise standards, status codes, and clean contract design."
    },
    {
      icon: <Database size={20} />,
      title: "MySQL Query Optimization",
      desc: "Deep expertise in database schema normalization, indexing strategies, and eliminating slow queries."
    },
    {
      icon: <ShieldCheck size={20} />,
      title: "RBAC & Data Security",
      desc: "Granular Role-Based Access Control, token authentication (Sanctum), and transactional safeguards."
    },
    {
      icon: <Zap size={20} />,
      title: "AI-Assisted Acceleration",
      desc: "Leveraging Claude and Google Antigravity to speed up prototyping, code reviews, and feature delivery."
    }
  ];

  return (
    <section id="about" className="section-wrapper">
      <div className="section-header">
        <div className="section-eyebrow">
          <span>// 01. Background & Philosophy</span>
        </div>
        <h2 className="section-title">
          Architecting Resilient <span className="gradient-text-laravel">Backend Systems</span>
        </h2>
        <p className="section-subtitle">
          Focused on stability, performance, and maintainable software engineering. Here is a snapshot of my professional journey.
        </p>
      </div>

      <div className="about-grid">
        {/* Left Column: Narrative & Pillars */}
        <div className="glass-card about-card">
          <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '16px', color: 'var(--text-primary)' }}>
            About Me
          </h3>
          
          <p className="about-bio-text">
            I am a <strong>Laravel Backend Developer</strong> with <strong>3+ years of professional experience</strong> building high-throughput REST APIs, multi-tenant SaaS platforms, and enterprise administrative backends using Laravel, PHP, and MySQL.
          </p>
          
          <p className="about-bio-text" style={{ marginBottom: '28px' }}>
            Throughout my career across Kode Creators, Netizens Technologies, and Codeverse Weenggs Solutions, I have specialized in role-based access control (RBAC), third-party payment integrations, and deep database query optimization. I harness AI-assisted engineering tools (Claude, Google Antigravity) to deliver validated features at maximum speed.
          </p>

          <h4 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '16px', color: 'var(--text-primary)' }}>
            Engineering Pillars
          </h4>

          <div className="about-highlights-grid">
            {pillars.map((pil, idx) => (
              <div key={idx} className="pillar-item">
                <div className={`pillar-icon-wrapper ${idx % 2 === 0 ? 'laravel' : ''}`}>
                  {pil.icon}
                </div>
                <div className="pillar-title">{pil.title}</div>
                <div className="pillar-desc">{pil.desc}</div>
              </div>
            ))}
          </div>

          {/* Soft Skills */}
          <div style={{ marginTop: '28px' }}>
            <h4 style={{ fontSize: '0.92rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}>
              Core Professional Values
            </h4>
            <div className="soft-skills-wrap">
              {portfolioData.softSkills.map((sk, i) => (
                <div key={i} className="soft-skill-chip">
                  <CheckCircle size={14} color="var(--accent-emerald)" />
                  <span>{sk}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Awards & Education */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Awards Card */}
          {portfolioData.awards.map((aw, i) => (
            <div key={i} className="award-box">
              <div className="award-trophy-icon">
                <Award size={26} />
              </div>
              <div>
                <div className="award-title">{aw.title} ({aw.year})</div>
                <div className="award-org">{aw.organization}</div>
                <div className="award-desc">{aw.description}</div>
              </div>
            </div>
          ))}

          {/* Education Card */}
          <div className="glass-card about-card" style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
              <GraduationCap size={24} color="var(--accent-cyan)" />
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                Academic Background
              </h3>
            </div>

            <div className="education-list">
              {portfolioData.education.map((edu, idx) => (
                <div key={idx} className="edu-card">
                  <div className="edu-header">
                    <span className="edu-degree">{edu.degree}</span>
                    <span className="badge badge-cyan">{edu.badge}</span>
                  </div>
                  <div className="edu-inst">{edu.institution}</div>
                  <div className="edu-footer">
                    <span>{edu.period}</span>
                    <span className="edu-score">{edu.score}</span>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: '24px', padding: '16px', background: 'rgba(255, 255, 255, 0.02)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '4px' }}>
                <Clock size={16} color="var(--accent-laravel)" />
                <span>Work Location & Mobility</span>
              </div>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                Located in Bajipura, Gujarat with on-site and hybrid work history across Vadodara & Surat. Open to remote or on-site engineering roles worldwide.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
