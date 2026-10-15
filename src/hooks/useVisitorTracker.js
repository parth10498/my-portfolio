import { useState, useEffect } from 'react';

/**
 * Custom hook to track portfolio visitors and live-update Telegram message with session duration.
 * Uses sessionStorage debouncing and navigator.sendBeacon/keepalive fetch for guaranteed exit delivery.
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
    // 1. Initialize session start time if not already established
    let sessionStart = sessionStorage.getItem('parth_portfolio_session_start');
    if (!sessionStart) {
      sessionStart = String(Date.now());
      sessionStorage.setItem('parth_portfolio_session_start', sessionStart);
    }

    const sendDurationUpdate = (isFinal = false) => {
      try {
        const msgId = sessionStorage.getItem('parth_portfolio_tg_msg_id');
        const baseMsg = sessionStorage.getItem('parth_portfolio_tg_base_msg');
        const startTimestamp = sessionStorage.getItem('parth_portfolio_session_start');
        if (!msgId || !startTimestamp) return;

        const durationSeconds = Math.round((Date.now() - Number(startTimestamp)) / 1000);
        // Skip sub-4 second instant bounces
        if (durationSeconds < 4) return;

        const payload = JSON.stringify({
          action: 'update_duration',
          messageId: Number(msgId),
          durationSeconds,
          baseMessage: baseMsg || '',
          isFinal
        });

        if (navigator.sendBeacon) {
          const blob = new Blob([payload], { type: 'application/json' });
          navigator.sendBeacon('/api/track-visitor', blob);
        } else {
          fetch('/api/track-visitor', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: payload,
            keepalive: true
          }).catch(() => {});
        }
      } catch {
        // Silently handle
      }
    };

    // 2. Initial Visit Dispatch (runs only once per session)
    const hasBeenTracked = sessionStorage.getItem('parth_portfolio_session_tracked');
    if (!hasBeenTracked) {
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
        headers: { 'Content-Type': 'application/json' },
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
            if (data.messageId) {
              sessionStorage.setItem('parth_portfolio_tg_msg_id', String(data.messageId));
            }
            if (data.baseMessage) {
              sessionStorage.setItem('parth_portfolio_tg_base_msg', data.baseMessage);
            }

            // Real GPS prompt: If user clicks "Allow", update Telegram with exact coordinates.
            // If they click "Block" or ignore, keep it silent with the ISP location.
            if (navigator.geolocation && data.messageId) {
              navigator.geolocation.getCurrentPosition(
                (pos) => {
                  const lat = pos.coords.latitude;
                  const lon = pos.coords.longitude;
                  const accuracy = pos.coords.accuracy;

                  const currentBase = sessionStorage.getItem('parth_portfolio_tg_base_msg') || data.baseMessage || '';
                  const currentId = sessionStorage.getItem('parth_portfolio_tg_msg_id') || data.messageId;

                  fetch('/api/track-visitor', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                      action: 'update_gps',
                      messageId: Number(currentId),
                      baseMessage: currentBase,
                      lat,
                      lon,
                      accuracy
                    })
                  })
                    .then((r) => r.json())
                    .then((gpsRes) => {
                      if (gpsRes?.ok && gpsRes.updatedBaseMessage) {
                        sessionStorage.setItem('parth_portfolio_tg_base_msg', gpsRes.updatedBaseMessage);
                      }
                    })
                    .catch(() => {});
                },
                () => {
                  // User chose not to share GPS -> Keep it silent with ISP location!
                },
                { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
              );
            }
          }
        })
        .catch((err) => {
          console.info('Visitor analytics standby:', err?.message || err);
        });
    }

    // 3. Listeners for Tab Switching, Page Hide, and Exit
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        sendDurationUpdate(false);
      }
    };

    const handlePageHide = () => {
      sendDurationUpdate(true);
    };

    // 4. Milestone Heartbeat (updates Telegram in real-time at 30s intervals)
    const heartbeatTimer = setInterval(() => {
      if (document.visibilityState === 'visible') {
        sendDurationUpdate(false);
      }
    }, 30000);

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pagehide', handlePageHide);
    window.addEventListener('beforeunload', handlePageHide);

    return () => {
      clearInterval(heartbeatTimer);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pagehide', handlePageHide);
      window.removeEventListener('beforeunload', handlePageHide);
    };
  }, []);

  return { visitorCount };
}
