import { useState, useEffect } from 'react';

/**
 * Custom hook to track portfolio visitors and dispatch Telegram alerts.
 * Features session debouncing so refreshing does not trigger repeat notifications.
 */
export function useVisitorTracker() {
  const [visitorCount, setVisitorCount] = useState(() => {
    try {
      const cached = sessionStorage.getItem('parth_portfolio_visitor_count');
      return cached ? Number(cached) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    // Avoid double-logging in the same session
    const hasBeenTracked = sessionStorage.getItem('parth_portfolio_session_tracked');
    if (hasBeenTracked) {
      return;
    }

    const isLocal = 
      window.location.hostname === 'localhost' || 
      window.location.hostname === '127.0.0.1';

    const payload = {
      referrer: document.referrer || 'Direct Visit',
      screen: `${window.screen?.width || 0}x${window.screen?.height || 0}`,
      language: navigator.language || 'en',
      userAgent: navigator.userAgent || '',
      isDev: isLocal
    };

    fetch('/api/track-visitor', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (data?.ok) {
          sessionStorage.setItem('parth_portfolio_session_tracked', 'true');
          if (data.visitorCount) {
            setVisitorCount(data.visitorCount);
            sessionStorage.setItem('parth_portfolio_visitor_count', String(data.visitorCount));
          }
        }
      })
      .catch((err) => {
        // Tracker runs quietly in background without interrupting UX
        console.info('Visitor analytics standby:', err?.message || err);
      });
  }, []);

  return { visitorCount };
}
