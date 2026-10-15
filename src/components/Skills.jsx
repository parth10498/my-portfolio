import React, { useState } from 'react';
import { 
  Code2, 
  Layers, 
  Database, 
  ShieldCheck, 
  Sparkles, 
  Wrench,
  Check
} from 'lucide-react';

export default function Skills({ portfolioData }) {
  const [activeTab, setActiveTab] = useState('all');

  const tabs = [
    { id: 'all', label: 'All Technologies' },
    { id: 'frameworks', label: 'Frameworks & Libraries' },
    { id: 'languages', label: 'Languages' },
    { id: 'databases', label: 'Databases & Query Tuning' },
    { id: 'backendConcepts', label: 'Backend Architecture' },
    { id: 'aiAssisted', label: 'AI-Assisted Development' },
    { id: 'toolsAndTesting', label: 'Tools, UI/UX & Testing' }
  ];

  const { technicalSkills } = portfolioData;

  const categories = [
    {
      id: 'frameworks',
      title: 'Frameworks & Libraries',
      icon: <Layers size={20} color="var(--accent-laravel)" />,
      items: technicalSkills.frameworks
    },
    {
      id: 'languages',
      title: 'Languages',
      icon: <Code2 size={20} color="var(--accent-cyan)" />,
      items: technicalSkills.languages
    },
    {
      id: 'databases',
      title: 'Databases & Schema Optimization',
      icon: <Database size={20} color="var(--accent-emerald)" />,
      items: technicalSkills.databases
    },
    {
      id: 'backendConcepts',
      title: 'Backend Concepts & Security',
      icon: <ShieldCheck size={20} color="var(--accent-violet)" />,
      items: technicalSkills.backendConcepts
    },
    {
      id: 'aiAssisted',
      title: 'AI-Assisted Accelerated Engineering',
      icon: <Sparkles size={20} color="#F59E0B" />,
      items: technicalSkills.aiAssisted
    },
    {
      id: 'toolsAndTesting',
      title: 'Developer Tools, UI/UX & Testing',
      icon: <Wrench size={20} color="#38BDF8" />,
      items: technicalSkills.toolsAndTesting
    }
  ];

  const filteredCategories = activeTab === 'all' 
    ? categories 
    : categories.filter(c => c.id === activeTab);

  return (
    <section id="skills" className="section-wrapper">
      <div className="section-header">
        <div className="section-eyebrow">
          <span>// 02. Skills & Capabilities</span>
        </div>
        <h2 className="section-title">
          Technical Arsenal & <span className="gradient-text-cyan">Specialization</span>
        </h2>
        <p className="section-subtitle">
          Proven backend technologies, database architectures, and AI-accelerated workflows used in daily production environments.
        </p>
      </div>

      {/* Tabs */}
      <div className="skills-tab-nav">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`skill-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Categories Grid */}
      <div className="skills-content">
        {filteredCategories.map(cat => (
          <div key={cat.id} className="skills-category-group">
            <h3 className="skills-category-title">
              {cat.icon}
              <span>{cat.title}</span>
            </h3>

            <div className="skills-grid">
              {cat.items.map((skill, index) => (
                <div key={index} className="skill-card glass-card">
                  <div className="skill-header">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-percentage">{skill.level}%</span>
                  </div>

                  <div className="skill-bar-bg">
                    <div 
                      className="skill-bar-fill" 
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>

                  <p className="skill-highlight">
                    {skill.highlight}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
