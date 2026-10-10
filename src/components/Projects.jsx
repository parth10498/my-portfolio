import React, { useState } from 'react';
import { 
  ExternalLink, 
  Layers, 
  ArrowRight, 
  Eye, 
  ShieldCheck, 
  Database,
  Cpu
} from 'lucide-react';
import ProjectModal from './ProjectModal';

export default function Projects({ portfolioData, onShowToast }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'Enterprise System', label: 'Enterprise Systems' },
    { id: 'Security & RBAC', label: 'Security & RBAC' },
    { id: 'SaaS & FinTech', label: 'SaaS & FinTech' },
    { id: 'High Throughput & Real-Time', label: 'Real-Time & DB Optimization' }
  ];

  const filteredProjects = activeFilter === 'all'
    ? portfolioData.projects
    : portfolioData.projects.filter(p => p.category === activeFilter);

  return (
    <section id="projects" className="section-wrapper">
      <div className="section-header">
        <div className="section-eyebrow">
          <span>// 04. Selected Architecture</span>
        </div>
        <h2 className="section-title">
          Featured <span className="gradient-text-laravel">Backend Projects</span>
        </h2>
        <p className="section-subtitle">
          Real-world applications engineered with Laravel, MySQL, REST APIs, and RBAC. Click any project to inspect the architecture and implementation details.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="projects-filter-bar">
        {filters.map(f => (
          <button
            key={f.id}
            onClick={() => setActiveFilter(f.id)}
            className={`project-filter-btn ${activeFilter === f.id ? 'active' : ''}`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="projects-grid">
        {filteredProjects.map((proj) => (
          <div key={proj.id} className="project-card glass-card">
            {/* Visual Image */}
            <div className="project-img-wrapper">
              <img 
                src={proj.image} 
                alt={proj.title} 
                className="project-img" 
                loading="lazy"
              />
              <span className="project-category-badge">
                {proj.category}
              </span>
            </div>

            {/* Content */}
            <div className="project-content">
              <h3 className="project-title">{proj.title}</h3>
              <p className="project-desc">{proj.shortDescription}</p>

              {/* Highlights */}
              <div className="project-highlights-strip">
                <strong>Architecture Focus:</strong>
                <span>{proj.architectureHighlights.join(" • ")}</span>
              </div>

              {/* Tech Tags */}
              <div className="project-tags">
                {proj.tags.map((tag, i) => (
                  <span key={i} className="badge badge-cyan">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Footer Actions */}
              <div className="project-footer-actions">
                <button
                  onClick={() => setSelectedProject(proj)}
                  className="btn btn-primary btn-sm"
                  style={{ width: '100%' }}
                >
                  <Eye size={16} />
                  <span>View Architecture & Details</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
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
