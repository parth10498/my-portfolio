import React, { useEffect } from 'react';
import { 
  X, 
  Layers, 
  Cpu, 
  CheckCircle, 
  Database, 
  ShieldCheck, 
  ExternalLink,
  Code
} from 'lucide-react';

export default function ProjectModal({ project, onClose, onShowToast }) {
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

  if (!project) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-card" 
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose} 
          className="modal-close-btn"
          aria-label="Close project modal"
        >
          <X size={20} />
        </button>

        <img 
          src={project.image} 
          alt={project.title} 
          className="modal-img" 
        />

        <div className="modal-body">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
            <span className="badge badge-cyan">{project.category}</span>
          </div>

          <h3 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '12px' }}>
            {project.title}
          </h3>

          <p className="modal-text-block">
            {project.shortDescription}
          </p>

          {/* Problem & Solution */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '18px', marginBottom: '24px' }}>
            <div style={{ padding: '18px', background: 'rgba(255, 45, 32, 0.05)', border: '1px solid rgba(255, 45, 32, 0.2)', borderRadius: 'var(--radius-md)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, color: 'var(--accent-laravel)', marginBottom: '6px' }}>
                <Cpu size={18} />
                <span>The Challenge</span>
              </div>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {project.problem}
              </p>
            </div>

            <div style={{ padding: '18px', background: 'rgba(16, 185, 129, 0.05)', border: '1px solid rgba(16, 185, 129, 0.2)', borderRadius: 'var(--radius-md)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, color: 'var(--accent-emerald)', marginBottom: '6px' }}>
                <CheckCircle size={18} />
                <span>Backend Architecture Solution</span>
              </div>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {project.solution}
              </p>
            </div>
          </div>

          {/* Key Deliverables & Responsibilities */}
          <h4 className="modal-section-title">
            <Layers size={18} color="var(--accent-cyan)" />
            <span>Key Responsibilities & Deliverables</span>
          </h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
            {(project.whatIDid || project.features || []).map((feat, i) => (
              <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                <CheckCircle size={16} color="var(--accent-emerald)" style={{ flexShrink: 0, marginTop: '3px' }} />
                <span>{feat}</span>
              </li>
            ))}
          </ul>

          {/* Architecture Highlights */}
          <h4 className="modal-section-title">
            <Database size={18} color="var(--accent-violet)" />
            <span>Architecture & Performance Highlights</span>
          </h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '24px' }}>
            {project.architectureHighlights.map((arch, i) => (
              <div 
                key={i} 
                style={{ 
                  padding: '10px 16px', 
                  background: 'rgba(255, 255, 255, 0.03)', 
                  border: '1px solid var(--border-medium)', 
                  borderRadius: 'var(--radius-md)', 
                  fontSize: '0.85rem', 
                  fontWeight: 600, 
                  color: 'var(--text-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <Code size={15} color="var(--accent-cyan)" />
                <span>{arch}</span>
              </div>
            ))}
          </div>

          {/* Tech Stack */}
          <h4 className="modal-section-title">
            <span>Technologies & Tools</span>
          </h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
            {project.tags.map((t, i) => (
              <span key={i} className="badge badge-laravel">
                {t}
              </span>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', borderTop: '1px solid var(--border-subtle)', paddingTop: '20px' }}>
            <button onClick={onClose} className="btn btn-secondary btn-sm">
              Close Details
            </button>
            <a 
              href="#contact" 
              onClick={(e) => {
                e.preventDefault();
                onClose();
                const contactEl = document.getElementById('contact');
                if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn btn-primary btn-sm"
            >
              Inquire About Similar Architecture
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
