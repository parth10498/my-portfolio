import React, { useState, useEffect } from 'react';
import { 
  Search, 
  X, 
  Terminal, 
  Briefcase, 
  FileText, 
  Mail, 
  Phone, 
  Cpu, 
  Layers, 
  Sparkles,
  Compass 
} from 'lucide-react';
import { LinkedinIcon, InstagramIcon, WhatsAppIcon } from './SocialIcons';

export default function CommandPalette({ isOpen, onClose, portfolioData, onOpenResume, onShowToast }) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onClose(prev => !prev);
      }
      if (e.key === 'Escape') {
        onClose(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!isOpen) return null;

  const actions = [
    {
      label: 'View Projects (Bento Showcase)',
      category: 'Navigation',
      icon: <Layers size={16} color="var(--accent-cyan)" />,
      run: () => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        onClose(false);
      }
    },
    {
      label: 'View Target Hubs & Gujarat Tech Corridor (Map)',
      category: 'Navigation',
      icon: <Compass size={16} color="#06B6D4" />,
      run: () => {
        document.getElementById('location')?.scrollIntoView({ behavior: 'smooth' });
        onClose(false);
      }
    },
    {
      label: 'Open Curriculum Vitae (Resume)',
      category: 'Action',
      icon: <FileText size={16} color="var(--accent-laravel)" />,
      run: () => {
        onClose(false);
        onOpenResume();
      }
    },
    {
      label: 'Copy Direct Email Address',
      category: 'Contact',
      icon: <Mail size={16} color="#10B981" />,
      run: () => {
        navigator.clipboard.writeText(portfolioData.personal.email);
        onShowToast(`Copied ${portfolioData.personal.email}`);
        onClose(false);
      }
    },
    {
      label: 'Copy Direct Phone Number',
      category: 'Contact',
      icon: <Phone size={16} color="#38BDF8" />,
      run: () => {
        navigator.clipboard.writeText(portfolioData.personal.phone);
        onShowToast(`Copied ${portfolioData.personal.phoneDisplay}`);
        onClose(false);
      }
    },
    {
      label: 'Chat Directly on WhatsApp (+91 9712165616)',
      category: 'Contact',
      icon: <WhatsAppIcon size={16} color="#25D366" />,
      run: () => {
        window.open(portfolioData.personal.social.whatsapp, '_blank');
        onClose(false);
      }
    },
    {
      label: 'Connect on LinkedIn',
      category: 'Social',
      icon: <LinkedinIcon size={16} color="#0A66C2" />,
      run: () => {
        window.open(portfolioData.personal.social.linkedin, '_blank');
        onClose(false);
      }
    },
    {
      label: 'Follow on Instagram',
      category: 'Social',
      icon: <InstagramIcon size={16} color="#E1306C" />,
      run: () => {
        window.open(portfolioData.personal.social.instagram, '_blank');
        onClose(false);
      }
    }
  ];

  const filtered = actions.filter(a => 
    a.label.toLowerCase().includes(query.toLowerCase()) ||
    a.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="modal-overlay" onClick={() => onClose(false)} style={{ zIndex: 3000 }}>
      <div 
        className="glass-card" 
        onClick={(e) => e.stopPropagation()}
        style={{ 
          maxWidth: '560px', 
          width: '100%', 
          borderRadius: 'var(--radius-xl)', 
          padding: '0', 
          overflow: 'hidden',
          background: 'var(--bg-surface-elevated)',
          border: '1px solid var(--border-medium)',
          boxShadow: '0 25px 60px rgba(0,0,0,0.7)'
        }}
      >
        {/* Search Input Bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px 20px', borderBottom: '1px solid var(--border-subtle)' }}>
          <Search size={18} color="var(--accent-cyan)" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or jump to section... (or press Esc to close)"
            style={{ 
              background: 'none', 
              border: 'none', 
              color: 'var(--text-primary)', 
              fontSize: '0.95rem', 
              width: '100%',
              outline: 'none'
            }}
            autoFocus
          />
          <button onClick={() => onClose(false)} style={{ color: 'var(--text-muted)' }}>
            <X size={18} />
          </button>
        </div>

        {/* Action List */}
        <div style={{ maxHeight: '320px', overflowY: 'auto', padding: '10px' }}>
          {filtered.length === 0 ? (
            <div style={{ padding: '24px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              No commands found matching "{query}"
            </div>
          ) : (
            filtered.map((item, idx) => (
              <div
                key={idx}
                onClick={item.run}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 16px',
                  borderRadius: 'var(--radius-md)',
                  cursor: 'pointer',
                  transition: 'background var(--transition-fast)'
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.06)'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  {item.icon}
                  <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                    {item.label}
                  </span>
                </div>
                <span className="badge" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', background: 'rgba(255,255,255,0.04)' }}>
                  {item.category}
                </span>
              </div>
            ))
          )}
        </div>

        {/* Footer tip */}
        <div style={{ padding: '10px 20px', background: 'rgba(0,0,0,0.2)', borderTop: '1px solid var(--border-subtle)', fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', justifyContent: 'space-between' }}>
          <span>Navigation Quick Shortcut</span>
          <span>Press <kbd style={{ padding: '2px 6px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px' }}>Esc</kbd> to exit</span>
        </div>
      </div>
    </div>
  );
}
