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

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { referrer, screen, language, userAgent, isDev } = req.body || {};

    const botToken = process.env.VITE_TELEGRAM_BOT_TOKEN || process.env.TELEGRAM_BOT_TOKEN || '8166877186:AAEhdUHLFjeualthA1t9xVMvhd7LeYMAZBU';
    const chatId = process.env.VITE_TELEGRAM_CHAT_ID || process.env.TELEGRAM_CHAT_ID || '675436492';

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
      city: 'Unknown City',
      region: 'Unknown Region',
      country: 'Unknown Country',
      flag: '🌐',
      isp: 'Unknown ISP'
    };

    try {
      const isLocal = !clientIp || clientIp === '127.0.0.1' || clientIp === '::1' || clientIp.startsWith('192.168.') || clientIp.startsWith('10.');
      const geoUrl = isLocal ? 'https://ipwho.is/' : `https://ipwho.is/${clientIp}`;
      const geoRes = await fetch(geoUrl, { signal: AbortSignal.timeout(4000) });
      if (geoRes.ok) {
        const geoData = await geoRes.json();
        if (geoData.success) {
          geo.city = geoData.city || 'Unknown City';
          geo.region = geoData.region || 'Unknown Region';
          geo.country = geoData.country || 'Unknown Country';
          geo.flag = geoData.flag?.emoji || '🌐';
          geo.isp = geoData.connection?.isp || geoData.connection?.org || 'Unknown ISP';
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

    // 6. Build Telegram Message
    const countDisplay = visitorCount ? `<b>#${visitorCount}</b>` : '<i>(Tracking...)</i>';
    const devTag = isDev ? ' <code>[TEST / DEV]</code>' : '';

    const tgHtml = 
      `👁️ <b>New Portfolio Visitor!</b>${devTag}\n\n` +
      `🔢 <b>Visitor Count:</b> ${countDisplay}\n` +
      `📍 <b>Location:</b> ${escapeHtml(geo.city)}, ${escapeHtml(geo.region)}, ${escapeHtml(geo.country)} ${geo.flag}\n` +
      `🏢 <b>ISP / Network:</b> ${escapeHtml(geo.isp)}\n` +
      `📱 <b>Device:</b> ${type} (${escapeHtml(browser)} on ${escapeHtml(os)})\n` +
      `🖥️ <b>Screen:</b> ${escapeHtml(screen || 'N/A')} • <b>Lang:</b> ${escapeHtml(language || 'en')}\n` +
      `🔗 <b>Referrer:</b> ${escapeHtml(referrer || 'Direct Visit')}\n` +
      `⏰ <b>Visited:</b> ${istTime} (IST)`;

    // 7. Dispatch to Telegram
    let telegramSent = false;
    if (botToken && chatId) {
      try {
        const tgRes = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: chatId,
            text: tgHtml,
            parse_mode: 'HTML'
          }),
          signal: AbortSignal.timeout(5000)
        });
        const tgData = await tgRes.json();
        telegramSent = tgData.ok === true;
      } catch (err) {
        console.error('Telegram visitor notification error:', err.message);
      }
    }

    return res.status(200).json({
      ok: true,
      visitorCount,
      telegramSent,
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
