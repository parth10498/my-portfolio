import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Sparkles, 
  Layers, 
  Database, 
  ShieldCheck, 
  Cpu, 
  ArrowRight,
  Code2,
  Terminal,
  Zap,
  Play,
  RotateCcw,
  Check,
  CreditCard,
  Heart,
  UserCheck
} from 'lucide-react';
import ProjectModal from './ProjectModal';

export default function Projects({ portfolioData, onShowToast }) {
  const [selectedProject, setSelectedProject] = useState(null);
  const { aiAdaptability, projects } = portfolioData;

  // Interactive widget states for each project card
  const [queryOptimized, setQueryOptimized] = useState(false);
  const [activeRole, setActiveRole] = useState('Admin');
  const [paymentStep, setPaymentStep] = useState(0);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [matchedUser, setMatchedUser] = useState(false);
  const [isMatching, setIsMatching] = useState(false);

  // Cross-tech preview selector in AI banner
  const [selectedAiTech, setSelectedAiTech] = useState('Python / FastAPI');

  const aiTechExamples = {
    'Python / FastAPI': {
      stack: 'Python 3.12 + FastAPI + Pydantic',
      useCase: 'Asynchronous microservices, high-speed data validation, automated background scripts',
      aiWorkflow: 'Used Claude & Google Antigravity to quickly build Pydantic schemas, asynchronous routers, and unit test suites.'
    },
    'Flutter Backend / Dart': {
      stack: 'RESTful API Contracts + JSON Serialization',
      useCase: 'Mobile client-to-backend API contract synchronization, token auth, and real-time push schemas',
      aiWorkflow: 'Used AI assistance to align backend endpoints and data schemas directly with mobile client specifications.'
    },
    'Node.js / Express': {
      stack: 'Node.js + Express / NestJS',
      useCase: 'Event-driven webhooks, WebSocket streaming relays, and microservice integration',
      aiWorkflow: 'Rapid prototyping of middleware handlers and asynchronous webhook processors.'
    },
    'Go / Microservices': {
      stack: 'Go (Golang) + Gin / Fiber',
      useCase: 'Lightweight high-concurrency microservices with near-zero memory footprint',
      aiWorkflow: 'AI-assisted syntax translation, goroutine concurrency modeling, and benchmarking.'
    }
  };

  const handleRunQueryOptimizer = () => {
    setQueryOptimized(prev => !prev);
    if (!queryOptimized) {
      onShowToast("Database query indexed! Latency dropped from 420ms to 18ms.");
    }
  };

  const handleSimulatePayment = () => {
    if (isProcessingPayment) return;
    setIsProcessingPayment(true);
    setPaymentStep(1);

    setTimeout(() => {
      setPaymentStep(2);
      setTimeout(() => {
        setPaymentStep(3);
        setIsProcessingPayment(false);
        onShowToast("Payment webhook verified & inventory deducted!");
      }, 700);
    }, 700);
  };

  const handleRunMatch = () => {
    if (isMatching) return;
    setIsMatching(true);
    setTimeout(() => {
      setIsMatching(false);
      setMatchedUser(true);
      onShowToast("Match algorithm executed in 24ms! Push alert dispatched.");
    }, 600);
  };

  return (
    <section id="projects" className="section-wrapper">
      <div className="section-header">
        <div className="section-eyebrow">
          <span>// 04. Unique Bento Architecture</span>
        </div>
        <h2 className="section-title">
          Interactive <span className="gradient-text-laravel">Backend Bento</span> Showcase
        </h2>
        <p className="section-subtitle">
          Explore the exact systems I've built with interactive live simulations, plus my proven ability to adapt to any technology stack using AI.
        </p>
      </div>

      {/* 1. UNIQUE AI ADAPTABILITY INTERACTIVE LAB */}
      <div className="glass-card" style={{ 
        padding: '30px', 
        marginBottom: '40px', 
        background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.08) 0%, rgba(139, 92, 246, 0.08) 50%, rgba(255, 45, 32, 0.08) 100%)',
        border: '1px solid rgba(6, 182, 212, 0.35)',
        borderRadius: 'var(--radius-xl)',
        boxShadow: '0 12px 36px rgba(0,0,0,0.3)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '14px', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ 
              width: '44px', 
              height: '44px', 
              borderRadius: 'var(--radius-md)', 
              background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-laravel))',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Sparkles size={22} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                  Can Work With Any Tech Stack Using AI
                </h3>
                <span className="badge badge-cyan" style={{ fontSize: '0.72rem' }}>Tech-Agnostic</span>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)' }}>
                Core Laravel &amp; PHP Mastery + AI Cross-Stack Acceleration (Claude &amp; Google Antigravity)
              </p>
            </div>
          </div>
        </div>

        <p style={{ fontSize: '0.96rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '22px' }}>
          {aiAdaptability.description}
        </p>

        {/* Interactive Stack Explorer Tabs */}
        <div style={{ padding: '20px', background: 'rgba(0, 0, 0, 0.35)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-subtle)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', marginBottom: '14px' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}>
              Interactive Stack Cross-Adaptability Preview:
            </span>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {Object.keys(aiTechExamples).map((tech) => (
                <button
                  key={tech}
                  onClick={() => setSelectedAiTech(tech)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.78rem',
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 600,
                    background: selectedAiTech === tech ? 'var(--gradient-cyan)' : 'rgba(255,255,255,0.05)',
                    color: selectedAiTech === tech ? '#FFFFFF' : 'var(--text-secondary)',
                    border: '1px solid',
                    borderColor: selectedAiTech === tech ? 'transparent' : 'var(--border-subtle)',
                    transition: 'all 0.2s ease'
                  }}
                >
                  {tech}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px', fontSize: '0.88rem' }}>
            <div style={{ padding: '14px', background: 'rgba(255,255,255,0.02)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
              <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: '4px' }}>Target Stack &amp; Scope:</strong>
              <span style={{ color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)', fontSize: '0.82rem' }}>
                {aiTechExamples[selectedAiTech].stack}
              </span>
              <p style={{ marginTop: '6px', color: 'var(--text-secondary)', fontSize: '0.84rem' }}>
                {aiTechExamples[selectedAiTech].useCase}
              </p>
            </div>

            <div style={{ padding: '14px', background: 'rgba(255,255,255,0.02)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
              <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: '4px' }}>How AI Enables Rapid Delivery:</strong>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.84rem', lineHeight: 1.6 }}>
                {aiTechExamples[selectedAiTech].aiWorkflow}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. ASYMMETRIC BENTO GRID SHOWCASE */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', 
        gap: '24px' 
      }}>

        {/* BENTO CARD 1: CMS (Content Management System) */}
        <div className="glass-card" style={{ padding: '28px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <span className="badge badge-cyan">Enterprise CMS</span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>// 01</span>
            </div>

            <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px' }}>
              CMS (Content Management System)
            </h3>

            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '16px' }}>
              Managed employee attendance workflows, database query optimization, and salary calculation modules.
            </p>

            {/* What Parth Knows & Built */}
            <div style={{ marginBottom: '20px' }}>
              <h4 style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', marginBottom: '8px', fontWeight: 700 }}>
                What I Built &amp; Handled:
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.88rem', color: 'var(--text-primary)' }}>
                  <CheckCircle2 size={16} color="var(--accent-laravel)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>Managed employee attendance tracking workflows</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.88rem', color: 'var(--text-primary)' }}>
                  <CheckCircle2 size={16} color="var(--accent-laravel)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>Optimized database queries for reporting &amp; salary computation</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.88rem', color: 'var(--text-primary)' }}>
                  <CheckCircle2 size={16} color="var(--accent-laravel)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>Built monthly salary and payroll calculation modules</span>
                </li>
              </ul>
            </div>

            {/* UNIQUE INTERACTIVE WIDGET: Query Optimizer Simulator */}
            <div style={{ 
              padding: '16px', 
              background: 'rgba(0,0,0,0.3)', 
              borderRadius: 'var(--radius-md)', 
              border: '1px solid var(--border-subtle)',
              marginBottom: '20px' 
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span style={{ fontSize: '0.78rem', fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                  [SQL Query Performance Simulation]
                </span>
                <span style={{ 
                  fontSize: '0.75rem', 
                  fontFamily: 'var(--font-mono)', 
                  color: queryOptimized ? '#10B981' : '#F59E0B',
                  fontWeight: 700 
                }}>
                  {queryOptimized ? '18ms (Index: emp_date_idx)' : '420ms (Full Table Scan)'}
                </span>
              </div>

              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--text-secondary)', marginBottom: '10px', background: 'rgba(0,0,0,0.4)', padding: '8px', borderRadius: '4px' }}>
                {queryOptimized 
                  ? 'SELECT * FROM attendance USE INDEX (emp_date_idx) WHERE emp_id = ? ...' 
                  : 'SELECT * FROM attendance WHERE emp_id = ? (Slow query detected)'}
              </div>

              <button
                onClick={handleRunQueryOptimizer}
                className="btn btn-secondary btn-sm"
                style={{ width: '100%', fontSize: '0.78rem', padding: '6px' }}
              >
                <Zap size={13} color="var(--accent-laravel)" />
                <span>{queryOptimized ? 'Reset to Unoptimized Query' : '⚡ Simulate Query Optimization (74% Faster)'}</span>
              </button>
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
              <span className="badge badge-laravel">Laravel</span>
              <span className="badge badge-cyan">MySQL</span>
              <span className="badge badge-emerald">Query Optimization</span>
              <span className="badge badge-violet">Salary Modules</span>
            </div>

            <button
              onClick={() => setSelectedProject(projects[0])}
              className="btn btn-secondary btn-sm"
              style={{ width: '100%' }}
            >
              <span>View Architecture Details</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>

        {/* BENTO CARD 2: Admin Panel Development */}
        <div className="glass-card" style={{ padding: '28px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <span className="badge badge-cyan">Security &amp; RBAC</span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>// 02</span>
            </div>

            <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px' }}>
              Admin Panel Development
            </h3>

            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '16px' }}>
              Developed secure dashboards with role-based access control (RBAC), focused on performance and data security.
            </p>

            {/* What Parth Knows & Built */}
            <div style={{ marginBottom: '20px' }}>
              <h4 style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', marginBottom: '8px', fontWeight: 700 }}>
                What I Built &amp; Handled:
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.88rem', color: 'var(--text-primary)' }}>
                  <CheckCircle2 size={16} color="var(--accent-laravel)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>Developed dashboards with granular role-based access control</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.88rem', color: 'var(--text-primary)' }}>
                  <CheckCircle2 size={16} color="var(--accent-laravel)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>Focused on high application performance and data security</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.88rem', color: 'var(--text-primary)' }}>
                  <CheckCircle2 size={16} color="var(--accent-laravel)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>Enforced authorization gates across admin views &amp; endpoints</span>
                </li>
              </ul>
            </div>

            {/* UNIQUE INTERACTIVE WIDGET: RBAC Matrix Switcher */}
            <div style={{ 
              padding: '16px', 
              background: 'rgba(0,0,0,0.3)', 
              borderRadius: 'var(--radius-md)', 
              border: '1px solid var(--border-subtle)',
              marginBottom: '20px' 
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <span style={{ fontSize: '0.78rem', fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                  [Interactive RBAC Permission Gate]
                </span>
                <span className="badge badge-cyan" style={{ fontSize: '0.7rem' }}>
                  {activeRole}
                </span>
              </div>

              {/* Role Toggle Tabs */}
              <div style={{ display: 'flex', gap: '6px', marginBottom: '12px' }}>
                {['Admin', 'Manager', 'Viewer'].map((role) => (
                  <button
                    key={role}
                    onClick={() => setActiveRole(role)}
                    style={{
                      flex: 1,
                      padding: '5px 8px',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: '0.74rem',
                      fontFamily: 'var(--font-mono)',
                      background: activeRole === role ? 'rgba(6, 182, 212, 0.2)' : 'rgba(255,255,255,0.03)',
                      color: activeRole === role ? 'var(--accent-cyan)' : 'var(--text-muted)',
                      border: '1px solid',
                      borderColor: activeRole === role ? 'var(--accent-cyan)' : 'var(--border-subtle)'
                    }}
                  >
                    {role}
                  </button>
                ))}
              </div>

              {/* Live Permission Status */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', fontSize: '0.74rem', fontFamily: 'var(--font-mono)' }}>
                <div style={{ color: activeRole === 'Admin' || activeRole === 'Manager' ? '#10B981' : '#EF4444' }}>
                  ● Manage Users: {activeRole === 'Admin' ? 'WRITE' : activeRole === 'Manager' ? 'VIEW ONLY' : 'DENIED'}
                </div>
                <div style={{ color: activeRole === 'Admin' ? '#10B981' : '#EF4444' }}>
                  ● Salary Ledger: {activeRole === 'Admin' ? 'WRITE' : 'DENIED'}
                </div>
                <div style={{ color: activeRole === 'Admin' || activeRole === 'Manager' ? '#10B981' : '#F59E0B' }}>
                  ● Audit Logs: {activeRole === 'Admin' ? 'FULL' : 'LIMITED'}
                </div>
                <div style={{ color: '#10B981' }}>
                  ● View Stats: ALLOWED
                </div>
              </div>
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
              <span className="badge badge-laravel">Laravel</span>
              <span className="badge badge-cyan">RBAC Security</span>
              <span className="badge badge-emerald">Filament/Livewire</span>
              <span className="badge badge-violet">MySQL</span>
            </div>

            <button
              onClick={() => setSelectedProject(projects[1])}
              className="btn btn-secondary btn-sm"
              style={{ width: '100%' }}
            >
              <span>View Architecture Details</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>

        {/* BENTO CARD 3: E-Commerce Backend */}
        <div className="glass-card" style={{ padding: '28px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <span className="badge badge-cyan">SaaS &amp; Payments</span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>// 03</span>
            </div>

            <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px' }}>
              E-Commerce Backend
            </h3>

            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '16px' }}>
              Product &amp; order management backend, payment gateway integrations, and multi-tier role permissions.
            </p>

            {/* What Parth Knows & Built */}
            <div style={{ marginBottom: '20px' }}>
              <h4 style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', marginBottom: '8px', fontWeight: 700 }}>
                What I Built &amp; Handled:
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.88rem', color: 'var(--text-primary)' }}>
                  <CheckCircle2 size={16} color="var(--accent-laravel)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>Developed backend features &amp; admin panel for products and orders</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.88rem', color: 'var(--text-primary)' }}>
                  <CheckCircle2 size={16} color="var(--accent-laravel)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>Integrated third-party payment gateways (Stripe, PayPal, etc.)</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.88rem', color: 'var(--text-primary)' }}>
                  <CheckCircle2 size={16} color="var(--accent-laravel)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>Architected scalable role-based permissions across user levels</span>
                </li>
              </ul>
            </div>

            {/* UNIQUE INTERACTIVE WIDGET: Payment Gateway Webhook Pipeline */}
            <div style={{ 
              padding: '16px', 
              background: 'rgba(0,0,0,0.3)', 
              borderRadius: 'var(--radius-md)', 
              border: '1px solid var(--border-subtle)',
              marginBottom: '20px' 
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <span style={{ fontSize: '0.78rem', fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                  [Payment Webhook Lifecycle]
                </span>
                <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: paymentStep === 3 ? '#10B981' : 'var(--accent-cyan)' }}>
                  {paymentStep === 0 ? 'Ready' : paymentStep === 1 ? 'Receiving Webhook...' : paymentStep === 2 ? 'Verifying Signature...' : 'Payment Verified ✓'}
                </span>
              </div>

              {/* Progress Steps */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '12px' }}>
                <div style={{ flex: 1, height: '4px', borderRadius: '2px', background: paymentStep >= 1 ? '#10B981' : 'rgba(255,255,255,0.1)' }}></div>
                <div style={{ flex: 1, height: '4px', borderRadius: '2px', background: paymentStep >= 2 ? '#10B981' : 'rgba(255,255,255,0.1)' }}></div>
                <div style={{ flex: 1, height: '4px', borderRadius: '2px', background: paymentStep >= 3 ? '#10B981' : 'rgba(255,255,255,0.1)' }}></div>
              </div>

              <button
                onClick={handleSimulatePayment}
                disabled={isProcessingPayment}
                className="btn btn-secondary btn-sm"
                style={{ width: '100%', fontSize: '0.78rem', padding: '6px' }}
              >
                <CreditCard size={13} color="var(--accent-cyan)" />
                <span>{isProcessingPayment ? 'Processing Webhook...' : '▶ Simulate Payment Webhook (Stripe/PayPal)'}</span>
              </button>
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
              <span className="badge badge-laravel">Laravel</span>
              <span className="badge badge-cyan">Payment Gateways</span>
              <span className="badge badge-emerald">Order Flow</span>
              <span className="badge badge-violet">RBAC</span>
            </div>

            <button
              onClick={() => setSelectedProject(projects[2])}
              className="btn btn-secondary btn-sm"
              style={{ width: '100%' }}
            >
              <span>View Architecture Details</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>

        {/* BENTO CARD 4: Dating Application Backend */}
        <div className="glass-card" style={{ padding: '28px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <span className="badge badge-cyan">Real-Time Algorithms</span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>// 04</span>
            </div>

            <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px' }}>
              Dating Application Backend
            </h3>

            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '16px' }}>
              Profile handling logic, matchmaking algorithms, real-time secure notifications, and query speed optimization.
            </p>

            {/* What Parth Knows & Built */}
            <div style={{ marginBottom: '20px' }}>
              <h4 style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', marginBottom: '8px', fontWeight: 700 }}>
                What I Built &amp; Handled:
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.88rem', color: 'var(--text-primary)' }}>
                  <CheckCircle2 size={16} color="var(--accent-laravel)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>Developed profile handling and verification mechanisms</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.88rem', color: 'var(--text-primary)' }}>
                  <CheckCircle2 size={16} color="var(--accent-laravel)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>Engineered intelligent matchmaking logic algorithms</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.88rem', color: 'var(--text-primary)' }}>
                  <CheckCircle2 size={16} color="var(--accent-laravel)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>Built secure notification dispatch systems &amp; optimized queries</span>
                </li>
              </ul>
            </div>

            {/* UNIQUE INTERACTIVE WIDGET: Match Algorithm & Notification Dispatch */}
            <div style={{ 
              padding: '16px', 
              background: 'rgba(0,0,0,0.3)', 
              borderRadius: 'var(--radius-md)', 
              border: '1px solid var(--border-subtle)',
              marginBottom: '20px' 
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span style={{ fontSize: '0.78rem', fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                  [Matching Algorithm &amp; Dispatch]
                </span>
                <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: matchedUser ? '#10B981' : 'var(--text-muted)' }}>
                  {matchedUser ? 'Pairing Computed (24ms)' : 'Idle'}
                </span>
              </div>

              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--text-secondary)', marginBottom: '10px', background: 'rgba(0,0,0,0.4)', padding: '8px', borderRadius: '4px' }}>
                {matchedUser 
                  ? 'Score: 98% Compatibility • Dispatch: WebSocket Alert Dispatched' 
                  : 'Ready to compute candidate pairing vector...'}
              </div>

              <button
                onClick={handleRunMatch}
                disabled={isMatching}
                className="btn btn-secondary btn-sm"
                style={{ width: '100%', fontSize: '0.78rem', padding: '6px' }}
              >
                <Heart size={13} color="var(--accent-laravel)" />
                <span>{isMatching ? 'Running Match Algorithm...' : '⚡ Run Match Algorithm & Push Notification'}</span>
              </button>
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
              <span className="badge badge-laravel">Laravel</span>
              <span className="badge badge-cyan">Match Logic</span>
              <span className="badge badge-emerald">Push Notifications</span>
              <span className="badge badge-violet">Query Tuning</span>
            </div>

            <button
              onClick={() => setSelectedProject(projects[3])}
              className="btn btn-secondary btn-sm"
              style={{ width: '100%' }}
            >
              <span>View Architecture Details</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>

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
