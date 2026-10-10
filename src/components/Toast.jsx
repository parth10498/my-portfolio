import React from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';

export default function Toast({ message }) {
  if (!message) return null;

  return (
    <div className="toast-container">
      <div className="toast-message">
        <Sparkles size={16} color="var(--accent-cyan)" />
        <span>{message}</span>
      </div>
    </div>
  );
}
