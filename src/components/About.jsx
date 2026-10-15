import React from 'react';
import { 
  Server, 
  Database, 
  ShieldCheck, 
  Zap, 
  GraduationCap, 
  CheckCircle,
  CheckCircle2,
  Clock,
  Flame,
  Footprints,
  Bike,
  Activity,
  Target,
  Trophy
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
            Throughout my career across Kode Creators and Netizens Technologies, I have specialized in role-based access control (RBAC), payment gateway integrations (Razorpay, Stripe, Pine Labs, and IAP recurring subscriptions), and deep database query optimization. I harness AI-assisted engineering tools (Claude, Google Antigravity) to deliver validated features at maximum speed.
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

        {/* Right Column: Academic Background + Endurance & Sports */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

          {/* Education Card */}
          <div className="glass-card about-card">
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
          
          {/* Beyond Code: Endurance & Sports (Downside of Academic Background) */}
          {portfolioData.enduranceAndHobbies && (
            <div className="glass-card about-card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ 
                    width: '36px', 
                    height: '36px', 
                    borderRadius: 'var(--radius-sm)', 
                    background: 'rgba(255, 45, 32, 0.12)', 
                    border: '1px solid rgba(255, 45, 32, 0.3)',
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    color: 'var(--accent-laravel)' 
                  }}>
                    <Flame size={19} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '2px' }}>
                      Beyond Code: Endurance &amp; Sports
                    </h3>
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      Endurance running, century rides &amp; outdoor sports building grit and discipline
                    </p>
                  </div>
                </div>
              </div>

              {/* Pinnacle Endurance Goal: Ironman Triathlon */}
              {portfolioData.enduranceAndHobbies.ultimateGoal && (
                <div style={{
                  padding: '12px 16px',
                  borderRadius: 'var(--radius-md)',
                  background: 'linear-gradient(135deg, rgba(255, 45, 32, 0.08) 0%, rgba(6, 182, 212, 0.08) 100%)',
                  border: '1px solid rgba(255, 45, 32, 0.3)',
                  marginBottom: '18px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '10px'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--gradient-laravel)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#FFFFFF',
                      flexShrink: 0
                    }}>
                      <Trophy size={16} />
                    </div>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '0.92rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                          Ultimate Goal: {portfolioData.enduranceAndHobbies.ultimateGoal.title}
                        </span>
                        <span className="badge badge-laravel" style={{ fontSize: '0.68rem', padding: '2px 8px' }}>
                          Target
                        </span>
                      </div>
                      <span style={{ fontSize: '0.78rem', color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)' }}>
                        {portfolioData.enduranceAndHobbies.ultimateGoal.breakdown}
                      </span>
                    </div>
                  </div>
                  <span style={{ 
                    fontSize: '0.75rem', 
                    fontWeight: 700, 
                    color: '#F59E0B', 
                    background: 'rgba(245, 158, 11, 0.12)', 
                    padding: '4px 10px', 
                    borderRadius: 'var(--radius-full)',
                    border: '1px solid rgba(245, 158, 11, 0.3)'
                  }}>
                    ● In Training / Goal
                  </span>
                </div>
              )}

              {/* Running Milestones */}
              <div style={{ marginBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent-cyan)', marginBottom: '8px' }}>
                  <Footprints size={15} />
                  <span>Serious Runner Milestones:</span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {portfolioData.enduranceAndHobbies.runningMilestones.map((run, i) => (
                    <div 
                      key={i}
                      style={{
                        padding: '6px 11px',
                        borderRadius: 'var(--radius-md)',
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        background: run.status === 'completed' ? 'rgba(16, 185, 129, 0.08)' : 'rgba(245, 158, 11, 0.1)',
                        border: '1px solid',
                        borderColor: run.status === 'completed' ? 'rgba(16, 185, 129, 0.25)' : 'rgba(245, 158, 11, 0.35)',
                        color: run.status === 'completed' ? 'var(--text-primary)' : '#F59E0B',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '5px'
                      }}
                    >
                      {run.status === 'completed' ? (
                        <CheckCircle2 size={13} color="var(--accent-emerald)" />
                      ) : (
                        <Target size={13} color="#F59E0B" />
                      )}
                      <span><strong>{run.distance}</strong> {run.status === 'completed' ? 'Done' : '• In Progress'}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cycling Milestones */}
              <div style={{ marginBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent-cyan)', marginBottom: '8px' }}>
                  <Bike size={15} />
                  <span>Long-Distance Cycling:</span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {portfolioData.enduranceAndHobbies.cyclingMilestones.map((cyc, i) => (
                    <div 
                      key={i}
                      style={{
                        padding: '6px 11px',
                        borderRadius: 'var(--radius-md)',
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        background: 'rgba(6, 182, 212, 0.08)',
                        border: '1px solid rgba(6, 182, 212, 0.25)',
                        color: 'var(--text-primary)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '5px'
                      }}
                    >
                      <CheckCircle2 size={13} color="var(--accent-cyan)" />
                      <span><strong>{cyc.distance}</strong> ({cyc.label})</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Other Sports & Outdoors */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '8px' }}>
                  <Activity size={15} />
                  <span>Sports &amp; Outdoor Interests:</span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {portfolioData.enduranceAndHobbies.sportsAndActivities.map((act, i) => (
                    <span 
                      key={i} 
                      className="badge" 
                      style={{ 
                        padding: '5px 12px', 
                        fontSize: '0.78rem', 
                        background: 'rgba(255, 255, 255, 0.04)', 
                        border: '1px solid var(--border-subtle)',
                        color: 'var(--text-secondary)'
                      }}
                    >
                      {act.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
