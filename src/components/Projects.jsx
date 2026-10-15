import React from 'react';
import { 
  CheckCircle2, 
  Layers, 
  Database,
  ShieldCheck,
  CreditCard,
  Heart
} from 'lucide-react';

export default function Projects({ portfolioData }) {
  const { projects } = portfolioData;

  const projectIcons = {
    'cms-system': Database,
    'admin-panel': ShieldCheck,
    'ecommerce-backend': CreditCard,
    'dating-backend': Heart
  };

  return (
    <section id="projects" className="section-wrapper">
      <div className="section-header">
        <div className="section-eyebrow">
          <span>04. Featured Projects</span>
        </div>
        <h2 className="section-title">
          Featured <span className="gradient-text-laravel">Backend Projects</span>
        </h2>
        <p className="section-subtitle">
          Production systems, enterprise modules, and scalable REST APIs engineered with Laravel, MySQL, and clean backend architecture.
        </p>
      </div>

      {/* Clean Projects Grid */}
      <div className="projects-grid">
        {projects.map((project, index) => {
          const Icon = projectIcons[project.id] || Layers;

          return (
            <div 
              key={project.id}
              className="glass-card" 
              style={{ 
                padding: '28px', 
                display: 'flex', 
                flexDirection: 'column', 
                justifyContent: 'space-between'
              }}
            >
              <div>
                {/* Header: Category Badge & Project Index */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: 'var(--radius-sm)',
                      background: 'rgba(255, 85, 66, 0.12)',
                      border: '1px solid rgba(255, 85, 66, 0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--accent-laravel)'
                    }}>
                      <Icon size={16} />
                    </div>
                    <span className="badge badge-cyan">{project.category}</span>
                  </div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                    0{index + 1}
                  </span>
                </div>

                {/* Project Title */}
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '10px' }}>
                  {project.title}
                </h3>

                {/* Short Description */}
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '18px' }}>
                  {project.shortDescription}
                </p>

                {/* Key Deliverables Box */}
                <div className="deliverables-box">
                  <h4 style={{ 
                    fontSize: '0.74rem', 
                    textTransform: 'uppercase', 
                    letterSpacing: '0.06em', 
                    color: 'var(--accent-cyan)', 
                    marginBottom: '10px', 
                    fontWeight: 700,
                    fontFamily: 'var(--font-mono)' 
                  }}>
                    Key Deliverables:
                  </h4>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {(project.whatIDid || []).map((item, idx) => (
                      <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.85rem' }}>
                        <CheckCircle2 size={15} color="var(--accent-laravel)" style={{ flexShrink: 0, marginTop: '3px' }} />
                        <span style={{ color: 'var(--text-primary)' }}>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                {/* Tech Stack Badges */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: 0 }}>
                  {project.tags.map((tag, tagIdx) => (
                    <span 
                      key={tagIdx} 
                      className={`badge ${tagIdx === 0 ? 'badge-laravel' : tagIdx === 1 ? 'badge-cyan' : ''}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
