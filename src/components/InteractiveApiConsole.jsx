import React, { useState } from 'react';
import { 
  Terminal, 
  Play, 
  Copy, 
  Check, 
  Sparkles, 
  Clock, 
  CheckCircle2, 
  Send,
  Code
} from 'lucide-react';

export default function InteractiveApiConsole({ portfolioData, onShowToast }) {
  const [selectedEndpointIndex, setSelectedEndpointIndex] = useState(0);
  const [latency, setLatency] = useState(14);
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const endpoints = [
    ...portfolioData.apiEndpoints,
    {
      method: "POST",
      endpoint: "/api/v1/recruiter/inquire",
      description: "Sample payload to simulate incoming talent inquiry",
      response: {
        status: 201,
        message: "Inquiry successfully recorded in queue",
        dispatch_channel: "Laravel Queue :: RabbitMQ/Redis",
        notification: "Pushed to Parth Chaudhari's inbox",
        suggested_next_step: "Schedule technical interview or review project architecture"
      }
    }
  ];

  const current = endpoints[selectedEndpointIndex];

  const handleExecute = () => {
    setIsLoading(true);
    const simulatedLatency = Math.floor(Math.random() * 15) + 10;
    setTimeout(() => {
      setLatency(simulatedLatency);
      setIsLoading(false);
      onShowToast(`Response received in ${simulatedLatency}ms (Status: 200 OK)`);
    }, 280);
  };

  const copyResponse = () => {
    navigator.clipboard.writeText(JSON.stringify(current.response, null, 2));
    setCopied(true);
    onShowToast("JSON response copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="api-console" className="api-console-section">
      <div className="section-wrapper" style={{ paddingBottom: 0 }}>
        <div className="section-header">
          <div className="section-eyebrow">
            <span>// 05. Live API Explorer</span>
          </div>
          <h2 className="section-title">
            Interactive <span className="gradient-text-cyan">Developer Console</span>
          </h2>
          <p className="section-subtitle">
            Experience my backend mindset firsthand. Query simulated REST API endpoints to inspect profile data, technical competencies, and system responses.
          </p>
        </div>

        <div className="api-console-container">
          {/* Endpoint Tabs */}
          <div className="api-console-nav">
            {endpoints.map((ep, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setSelectedEndpointIndex(idx);
                  handleExecute();
                }}
                className={`api-endpoint-tab ${selectedEndpointIndex === idx ? 'active' : ''}`}
              >
                <span className={`http-method-badge ${ep.method.toLowerCase()}`}>
                  {ep.method}
                </span>
                <span>{ep.endpoint}</span>
              </button>
            ))}
          </div>

          {/* Active URL bar & controls */}
          <div className="api-console-bar">
            <div className="api-url-display">
              <span className={`http-method-badge ${current.method.toLowerCase()}`}>
                {current.method}
              </span>
              <span>https://api.parth.dev{current.endpoint}</span>
            </div>

            <div className="api-status-group">
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--accent-emerald)' }}>
                <CheckCircle2 size={15} />
                <span>Status: {current.response.status} OK</span>
              </span>

              <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-muted)' }}>
                <Clock size={14} />
                <span>{isLoading ? '...' : `${latency}ms`}</span>
              </span>

              <button
                onClick={handleExecute}
                className="btn btn-primary btn-sm"
                disabled={isLoading}
                style={{ padding: '6px 14px', fontSize: '0.8rem' }}
              >
                <Play size={13} fill="currentColor" />
                <span>Send</span>
              </button>

              <button
                onClick={copyResponse}
                className="btn btn-secondary btn-sm"
                title="Copy Response JSON"
                style={{ padding: '6px 12px' }}
              >
                {copied ? <Check size={14} color="#10B981" /> : <Copy size={14} />}
              </button>
            </div>
          </div>

          {/* Description bar */}
          <div style={{ padding: '8px 20px', background: 'rgba(255, 255, 255, 0.02)', borderBottom: '1px solid var(--border-subtle)', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            <strong>Endpoint Spec:</strong> {current.description}
          </div>

          {/* Response Viewer */}
          <pre className="api-response-viewer">
            <code>
              {JSON.stringify(current.response, null, 2)}
            </code>
          </pre>
        </div>
      </div>
    </section>
  );
}
