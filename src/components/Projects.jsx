import React, { useState } from 'react';
import { 
  CheckCircle2, 
  ArrowRight, 
  Layers, 
  Database,
  ShieldCheck,
  CreditCard,
  Heart
} from 'lucide-react';
import ProjectModal from './ProjectModal';

export default function Projects({ portfolioData, onShowToast }) {
  const [selectedProject, setSelectedProject] = useState(null);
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
          <span>// 04. Featured Projects</span>
        </div>
        <h2 className="section-title">
          Featured <span className="gradient-text-laravel">Backend Projects</span>
        </h2>
        <p className="section-subtitle">
          Production systems, enterprise modules, and scalable REST APIs engineered with Laravel, MySQL, and clean backend architecture.
        </p>
      </div>

      {/* Clean Projects Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
        gap: '24px' 
      }}>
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
                      background: 'rgba(255, 45, 32, 0.1)',
                      border: '1px solid rgba(255, 45, 32, 0.25)',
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
                <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '10px' }}>
                  {project.title}
                </h3>

                {/* Short Description */}
                <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '20px' }}>
                  {project.shortDescription}
                </p>

                {/* Key Deliverables */}
                <div style={{ marginBottom: '24px' }}>
                  <h4 style={{ 
                    fontSize: '0.76rem', 
                    textTransform: 'uppercase', 
                    letterSpacing: '0.06em', 
                    color: 'var(--text-muted)', 
                    marginBottom: '10px', 
                    fontWeight: 700 
                  }}>
                    Key Deliverables:
                  </h4>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {(project.whatIDid || []).map((item, idx) => (
                      <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.88rem' }}>
                        <CheckCircle2 size={16} color="var(--accent-laravel)" style={{ flexShrink: 0, marginTop: '3px' }} />
                        <span style={{ color: 'var(--text-primary)' }}>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                {/* Tech Stack Badges */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '20px' }}>
                  {project.tags.map((tag, tagIdx) => (
                    <span 
                      key={tagIdx} 
                      className={tagIdx === 0 ? 'badge badge-laravel' : tagIdx === 1 ? 'badge badge-cyan' : 'badge'}
                      style={tagIdx > 1 ? { background: 'rgba(255, 255, 255, 0.05)', color: 'var(--text-muted)', border: '1px solid var(--border-subtle)' } : {}}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* View Details Button */}
                <button
                  onClick={() => setSelectedProject(project)}
                  className="btn btn-secondary btn-sm"
                  style={{ width: '100%' }}
                >
                  <span>View Details</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          );
        })}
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
