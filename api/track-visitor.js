function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function parseDevice(ua = '') {
  let os = 'Unknown OS';
  if (/windows phone/i.test(ua)) os = 'Windows Phone';
  else if (/win/i.test(ua)) os = 'Windows';
  else if (/android/i.test(ua)) os = 'Android';
  else if (/iphone|ipad|ipod/i.test(ua)) os = 'iOS';
  else if (/mac/i.test(ua)) os = 'macOS';
  else if (/linux/i.test(ua)) os = 'Linux';

  let browser = 'Unknown Browser';
  if (/edg/i.test(ua)) browser = 'Edge';
  else if (/opr|opera/i.test(ua)) browser = 'Opera';
  else if (/chrome|crios/i.test(ua)) browser = 'Chrome';
  else if (/firefox|fxios/i.test(ua)) browser = 'Firefox';
  else if (/safari/i.test(ua)) browser = 'Safari';

  let type = 'Desktop 💻';
  if (/tablet|ipad/i.test(ua)) type = 'Tablet 📱';
  else if (/mobile|android|iphone/i.test(ua)) type = 'Mobile 📱';

  return { os, browser, type };
}

function formatDuration(seconds = 0) {
  if (seconds < 60) {
    return `${seconds} sec${seconds === 1 ? '' : 's'}`;
  }
  const mins = Math.floor(seconds / 60);
  const remSecs = seconds % 60;
  if (mins < 60) {
    return `${mins} min${mins === 1 ? '' : 's'} ${remSecs}s`;
  }
  const hours = Math.floor(mins / 60);
  const remMins = mins % 60;
  return `${hours}h ${remMins}m`;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const botToken = process.env.VITE_TELEGRAM_BOT_TOKEN || process.env.TELEGRAM_BOT_TOKEN || '8166877186:AAEhdUHLFjeualthA1t9xVMvhd7LeYMAZBU';
  const chatId = process.env.VITE_TELEGRAM_CHAT_ID || process.env.TELEGRAM_CHAT_ID || '675436492';

  try {
    const body = req.body || {};
    const { action } = body;

    // ========================================================
    // ACTION: UPDATE DURATION (In-place Telegram edit)
    // ========================================================
    if (action === 'update_duration') {
      const { messageId, durationSeconds, baseMessage, isFinal } = body;

      if (!messageId || !botToken || !chatId) {
        return res.status(400).json({ ok: false, error: 'Missing messageId or telegram credentials' });
      }

      const durationStr = formatDuration(durationSeconds || 0);
      let engagementTag = '';
      if (durationSeconds >= 180) {
        engagementTag = ' 🔥 <b>(High Engagement!)</b>';
      } else if (durationSeconds >= 60) {
        engagementTag = ' ⭐ <b>(Engaged)</b>';
      }

      const statusTag = isFinal ? '🏁' : '⏱️';
      const durationLine = `\n${statusTag} <b>Time Spent:</b> <code>${durationStr}</code>${engagementTag}`;

      // Update or append the duration line in baseMessage
      let updatedText = baseMessage || '';
      const marker = '\n⏱️ <b>Time Spent:</b>';
      const markerIdx = updatedText.indexOf(marker);
      if (markerIdx !== -1) {
        updatedText = updatedText.substring(0, markerIdx) + durationLine;
      } else {
        updatedText += durationLine;
      }

      const editRes = await fetch(`https://api.telegram.org/bot${botToken}/editMessageText`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          message_id: messageId,
          text: updatedText,
          parse_mode: 'HTML'
        }),
        signal: AbortSignal.timeout(5000)
      });

      const editData = await editRes.json();
      return res.status(200).json({ ok: true, edited: editData.ok === true });
    }

    // ========================================================
    // ACTION: UPDATE GPS (Real browser GPS coordinates granted)
    // ========================================================
    if (action === 'update_gps') {
      const { messageId, baseMessage, lat, lon, accuracy } = body;

      if (!messageId || !botToken || !chatId || lat == null || lon == null) {
        return res.status(400).json({ ok: false, error: 'Missing messageId or coordinates' });
      }

      // Reverse geocode if possible to get exact neighborhood / city
      let exactArea = '';
      try {
        const revRes = await fetch(
          `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`,
          { signal: AbortSignal.timeout(3000) }
        );
        if (revRes.ok) {
          const revData = await revRes.json();
          const parts = [revData.locality, revData.city, revData.principalSubdivision].filter(Boolean);
          if (parts.length > 0) {
            exactArea = ` ${parts.join(', ')}`;
          }
        }
      } catch (e) {
        console.warn('Reverse geocode error (non-fatal):', e.message);
      }

      const accStr = accuracy ? ` <code>(±${Math.round(accuracy)}m accuracy)</code>` : '';
      const gpsSection = 
        `🎯 <b>Real Device GPS:</b>${escapeHtml(exactArea)}\n` +
        `📌 <b>Exact Coords:</b> <code>${Number(lat).toFixed(6)}, ${Number(lon).toFixed(6)}</code>${accStr}\n` +
        `🗺️ <b>Real Map View:</b> <a href="https://www.google.com/maps?q=${lat},${lon}">Open Real Location</a>\n`;

      let updatedText = baseMessage || '';
      // Replace the ISP location section with the real GPS section
      const locMarker = '📍 <b>Location';
      const ispMarker = '🏢 <b>ISP / Network:</b>';
      const locIdx = updatedText.indexOf(locMarker);
      const ispIdx = updatedText.indexOf(ispMarker);

      if (locIdx !== -1 && ispIdx !== -1) {
        updatedText = updatedText.substring(0, locIdx) + gpsSection + updatedText.substring(ispIdx);
      } else {
        updatedText += `\n${gpsSection}`;
      }

      const editRes = await fetch(`https://api.telegram.org/bot${botToken}/editMessageText`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          message_id: messageId,
          text: updatedText,
          parse_mode: 'HTML'
        }),
        signal: AbortSignal.timeout(5000)
      });

      const editData = await editRes.json();
      return res.status(200).json({ 
        ok: true, 
        edited: editData.ok === true,
        updatedBaseMessage: updatedText
      });
    }

    // ========================================================
    // ACTION: INITIAL VISITOR TRACKING
    // ========================================================
    const { referrer, screen, language, userAgent, isDev } = body;

    // 1. Determine client IP
    let clientIp = req.headers['x-forwarded-for'] || 
                   req.headers['x-real-ip'] || 
                   req.socket?.remoteAddress || 
                   '';
    if (typeof clientIp === 'string' && clientIp.includes(',')) {
      clientIp = clientIp.split(',')[0].trim();
    }
    clientIp = clientIp.replace(/^::ffff:/, '');

    // 2. Fetch Geo Location from ipwho.is
    let geo = {
      ip: clientIp || 'Unknown IP',
      city: 'Unknown City',
      region: 'Unknown Region',
      country: 'Unknown Country',
      flag: '🌐',
      isp: 'Unknown ISP',
      lat: null,
      lon: null,
      postal: ''
    };

    try {
      const isLocal = !clientIp || clientIp === '127.0.0.1' || clientIp === '::1' || clientIp.startsWith('192.168.') || clientIp.startsWith('10.');
      const geoUrl = isLocal ? 'https://ipwho.is/' : `https://ipwho.is/${clientIp}`;
      const geoRes = await fetch(geoUrl, { signal: AbortSignal.timeout(4000) });
      if (geoRes.ok) {
        const geoData = await geoRes.json();
        if (geoData.success) {
          geo.ip = geoData.ip || clientIp || 'Unknown IP';
          geo.city = geoData.city || 'Unknown City';
          geo.region = geoData.region || 'Unknown Region';
          geo.country = geoData.country || 'Unknown Country';
          geo.flag = geoData.flag?.emoji || '🌐';
          geo.isp = geoData.connection?.isp || geoData.connection?.org || 'Unknown ISP';
          geo.lat = geoData.latitude || null;
          geo.lon = geoData.longitude || null;
          geo.postal = geoData.postal || '';
        }
      }
    } catch (e) {
      console.warn('Geo IP lookup error (non-fatal):', e.message);
    }

    // 3. Increment Visitor Counter
    let visitorCount = null;
    try {
      const countRes = await fetch(
        'https://countapi.mileshilliard.com/api/v1/hit/parth_chaudhari_portfolio_visits',
        { signal: AbortSignal.timeout(4000) }
      );
      if (countRes.ok) {
        const countData = await countRes.json();
        visitorCount = countData.value || null;
      }
    } catch (e) {
      console.warn('CountAPI lookup error (non-fatal):', e.message);
    }

    // 4. Device info
    const ua = userAgent || req.headers['user-agent'] || '';
    const { os, browser, type } = parseDevice(ua);

    // 5. Current Indian Standard Time (IST)
    const istTime = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'medium',
      timeStyle: 'short'
    }).format(new Date());

    // 6. Build Initial Telegram Message with active duration placeholder
    const countDisplay = visitorCount ? `<b>#${visitorCount}</b>` : '<i>(Tracking...)</i>';
    const devTag = isDev ? ' <code>[TEST / DEV]</code>' : '';

    let locationLine = `📍 <b>Location:</b> ${escapeHtml(geo.city)}, ${escapeHtml(geo.region)}, ${escapeHtml(geo.country)} ${geo.flag}`;
    if (geo.postal) {
      locationLine += ` <code>(${escapeHtml(geo.postal)})</code>`;
    }

    let coordsLine = '';
    let mapLink = '';
    if (geo.lat && geo.lon) {
      coordsLine = `\n📌 <b>Coordinates (ISP Hub):</b> <code>${geo.lat}, ${geo.lon}</code>`;
      mapLink = `\n🗺️ <b>Map View (ISP Hub):</b> <a href="https://www.google.com/maps?q=${geo.lat},${geo.lon}">Open in Google Maps</a>`;
    }

    const baseMessage = 
      `👁️ <b>New Portfolio Visitor!</b>${devTag}\n\n` +
      `🔢 <b>Visitor Count:</b> ${countDisplay}\n` +
      `🌐 <b>IP Address:</b> <code>${escapeHtml(geo.ip)}</code>\n` +
      `${locationLine}${coordsLine}${mapLink}\n` +
      `🏢 <b>ISP / Network:</b> ${escapeHtml(geo.isp)}\n` +
      `📱 <b>Device:</b> ${type} (${escapeHtml(browser)} on ${escapeHtml(os)})\n` +
      `🖥️ <b>Screen:</b> ${escapeHtml(screen || 'N/A')} • <b>Lang:</b> ${escapeHtml(language || 'en')}\n` +
      `🔗 <b>Referrer:</b> ${escapeHtml(referrer || 'Direct Visit')}\n` +
      `⏰ <b>Visited:</b> ${istTime} (IST)`;

    const initialTgHtml = `${baseMessage}\n⏱️ <b>Time Spent:</b> 🟢 <i>Active now...</i>`;

    // 7. Dispatch to Telegram
    let telegramSent = false;
    let messageId = null;

    if (botToken && chatId) {
      try {
        const tgRes = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: chatId,
            text: initialTgHtml,
            parse_mode: 'HTML'
          }),
          signal: AbortSignal.timeout(5000)
        });
        const tgData = await tgRes.json();
        telegramSent = tgData.ok === true;
        messageId = tgData.result?.message_id || null;
      } catch (err) {
        console.error('Telegram visitor notification error:', err.message);
      }
    }

    return res.status(200).json({
      ok: true,
      visitorCount,
      telegramSent,
      messageId,
      baseMessage: initialTgHtml,
      location: {
        city: geo.city,
        country: geo.country,
        flag: geo.flag
      }
    });
  } catch (error) {
    console.error('Visitor tracker error:', error);
    return res.status(500).json({ ok: false, error: error.message });
  }
}
