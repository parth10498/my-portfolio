import React from 'react';
import { 
  Briefcase, 
  MapPin, 
  Calendar, 
  CheckCircle2, 
  ArrowUpRight,
  Sparkles
} from 'lucide-react';

export default function Experience({ portfolioData }) {
  return (
    <section id="experience" className="section-wrapper">
      <div className="section-header">
        <div className="section-eyebrow">
          <span>03. Professional Journey</span>
        </div>
        <h2 className="section-title">
          Engineering <span className="gradient-text-brand">Work Experience</span>
        </h2>
        <p className="section-subtitle">
          Over 3+ years delivering mission-critical backend systems, APIs, and SaaS platforms across top technology firms.
        </p>
      </div>

      <div className="timeline-container">
        {portfolioData.workExperience.map((job) => (
          <div 
            key={job.id} 
            className={`timeline-item ${job.isCurrent ? 'active' : ''}`}
          >
            <div className="timeline-marker" />

            <div className="glass-card timeline-card">
              <div className="exp-header">
                <div className="exp-role-company">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <h3 className="exp-role">{job.role}</h3>
                    {job.isCurrent && (
                      <span className="badge badge-emerald" style={{ fontSize: '0.7rem', padding: '2px 8px' }}>
                        Active Role
                      </span>
                    )}
                  </div>
                  <span className="exp-company">{job.company}</span>
                </div>

                <div className="exp-meta">
                  <span className={`exp-period-pill ${job.isCurrent ? 'current' : ''}`}>
                    {job.period}
                  </span>
                  <span className="exp-location">
                    <MapPin size={14} />
                    {job.location}
                  </span>
                </div>
              </div>

              <p className="exp-summary">{job.description}</p>

              {/* Achievements Bullets */}
              <ul className="exp-bullets">
                {job.achievements.map((ach, index) => (
                  <li key={index} className="exp-bullet-item">
                    <CheckCircle2 size={16} className="exp-bullet-icon" />
                    <span>{ach}</span>
                  </li>
                ))}
              </ul>

              {/* Technologies */}
              <div className="exp-tech-tags">
                {job.technologies.map((tech, i) => (
                  <span key={i} className="badge badge-cyan">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
