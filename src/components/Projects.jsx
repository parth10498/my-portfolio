import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Sparkles, 
  Layers, 
  Database, 
  ShieldCheck, 
  Cpu, 
  ArrowRight,
  ExternalLink,
  Code2,
  Terminal
} from 'lucide-react';
import ProjectModal from './ProjectModal';

export default function Projects({ portfolioData, onShowToast }) {
  const [selectedProject, setSelectedProject] = useState(null);
  const { aiAdaptability, projects } = portfolioData;

  return (
    <section id="projects" className="section-wrapper">
      <div className="section-header">
        <div className="section-eyebrow">
          <span>// 04. Projects & Technical Versatility</span>
        </div>
        <h2 className="section-title">
          Real-World Projects & <span className="gradient-text-laravel">AI-Powered Versatility</span>
        </h2>
        <p className="section-subtitle">
          Direct hands-on experience building core backend modules, paired with the ability to adapt and deliver in any technology stack using AI-assisted engineering.
        </p>
      </div>

      {/* Prominent AI Adaptability Banner */}
      <div className="glass-card" style={{ 
        padding: '28px 32px', 
        marginBottom: '40px', 
        background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.08) 0%, rgba(255, 45, 32, 0.08) 100%)',
        border: '1px solid rgba(6, 182, 212, 0.3)',
        borderRadius: 'var(--radius-xl)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px', flexWrap: 'wrap' }}>
          <div style={{ 
            width: '40px', 
            height: '40px', 
            borderRadius: 'var(--radius-md)', 
            background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-laravel))',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Sparkles size={20} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-primary)' }}>
              {aiAdaptability.title}
            </h3>
            <span style={{ fontSize: '0.85rem', color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)' }}>
              {aiAdaptability.subtitle}
            </span>
          </div>
        </div>

        <p style={{ fontSize: '0.98rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '20px' }}>
          {aiAdaptability.description}
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '12px' }}>
          {aiAdaptability.capabilities.map((cap, i) => (
            <div key={i} style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '10px', 
              padding: '10px 14px', 
              background: 'rgba(255, 255, 255, 0.03)', 
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-subtle)',
              fontSize: '0.86rem',
              color: 'var(--text-primary)'
            }}>
              <CheckCircle2 size={16} color="var(--accent-emerald)" style={{ flexShrink: 0 }} />
              <span>{cap}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Simple, Clean Project Cards Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
        gap: '24px' 
      }}>
        {projects.map((proj) => (
          <div key={proj.id} className="glass-card" style={{ 
            padding: '28px', 
            display: 'flex', 
            flexDirection: 'column', 
            justifyContent: 'space-between',
            borderRadius: 'var(--radius-lg)'
          }}>
            <div>
              {/* Category & Title */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', gap: '8px' }}>
                <span className="badge badge-cyan" style={{ fontSize: '0.75rem' }}>
                  {proj.category}
                </span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                  Production Work
                </span>
              </div>

              <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px' }}>
                {proj.title}
              </h3>

              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '20px' }}>
                {proj.shortDescription}
              </p>

              {/* Exact things you know & built */}
              <div style={{ marginBottom: '20px' }}>
                <h4 style={{ 
                  fontSize: '0.8rem', 
                  textTransform: 'uppercase', 
                  letterSpacing: '0.05em', 
                  color: 'var(--text-muted)', 
                  marginBottom: '10px',
                  fontWeight: 700 
                }}>
                  What I Built & Handled:
                </h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {proj.whatIDid.map((item, idx) => (
                    <li key={idx} style={{ 
                      display: 'flex', 
                      alignItems: 'flex-start', 
                      gap: '8px', 
                      fontSize: '0.88rem', 
                      color: 'var(--text-primary)',
                      lineHeight: 1.5 
                    }}>
                      <CheckCircle2 size={16} color="var(--accent-laravel)" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              {/* Tags */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '18px' }}>
                {proj.tags.map((tag, i) => (
                  <span key={i} className="badge badge-laravel" style={{ fontSize: '0.72rem' }}>
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action */}
              <button
                onClick={() => setSelectedProject(proj)}
                className="btn btn-secondary btn-sm"
                style={{ width: '100%', fontSize: '0.85rem' }}
              >
                <span>View Full Details &amp; Architecture</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Detail Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onShowToast={onShowToast}
        />
      )}
    </section>
  );
}
